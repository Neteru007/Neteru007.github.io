import { Injectable } from '@angular/core';
import { supabase } from '../../../../core/auth/supabase-client';

export interface DemonologyBadge {
  badge_id: string;
  badge_name: string;
  score: number;
  issued_at: string;
}

type Submission =
  | DemonologyBadge
  | {
      badge_id: null;
      badge_name: null;
      score: number;
      issued_at: null;
    };

@Injectable({ providedIn: 'root' })
export class DemonologyBadgeService {
  async mine(): Promise<DemonologyBadge | null> {
    const { data, error } = await supabase
      .rpc('my_demonology_badge')
      .maybeSingle<DemonologyBadge>();
    if (error) throw error;
    return data;
  }

  async submit(answers: number[], displayName: string): Promise<Submission> {
    const { data, error } = await supabase
      .rpc('submit_demonology_v1', { answers, display_name: displayName })
      .single<Submission>();
    if (error) throw error;
    return data;
  }

  async verify(id: string): Promise<DemonologyBadge | null> {
    const { data, error } = await supabase
      .rpc('verify_demonology_badge', { id })
      .maybeSingle<DemonologyBadge>();
    if (error) throw error;
    return data;
  }
}

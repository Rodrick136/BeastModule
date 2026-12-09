<script lang="ts" setup>
import { computed, useModel } from "vue";
import * as DATA from "@/scripts/utils/data";
import type * as TYPES from "@/types/beast-types";

const props = defineProps<{
  type: keyof TYPES.TabMap;
  cat: string;
  index: number;
  item:
    | TYPES.Atavism
    | TYPES.Nightmare
    | TYPES.Gift
    | TYPES.LairTraitV1
    | TYPES.Chamber;
}>();
const itemModel = useModel(props, "item");
type Keys = Array<keyof typeof itemModel.value.effects>;

const keys = computed(() => Object.keys(itemModel.value.effects) as Keys);
</script>
<template>
  <h6>Effects:</h6>
  <template v-for="key in keys">
    <div class="form-line">
      <p>{{ DATA.EffectKeyToTitleMap[key] }}</p>
      <textarea
        :data-name="`${type}__state.${cat}[${index}].effects.${key}`"
        placeholder="Effects..."
        v-model="itemModel.effects[key]"
      ></textarea>
    </div>
  </template>
</template>

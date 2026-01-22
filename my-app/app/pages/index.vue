<template>
    <div>
        <h1> text server</h1>
        <pre>{{ data }}</pre>
    </div>
</template>

<script setup>
    
    const {data} = await useFetch('/api/hello')
</script>
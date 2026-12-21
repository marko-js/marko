// template.marko
const $placeholder_content2 = _content("a3", "inner loading");
const $await_content__setup__script = _script("a2", ($scope) => console.log("caught body effect"));
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content("a1", "caught <!>", "b%", 0, $catch_content__$params);
const $placeholder_content = _content("a0", "loading");

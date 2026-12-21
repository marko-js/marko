// template.marko
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content("a2", " ", " ", 0, $catch_content__$params);
const $try_content__setup__script = _script("a1", ($scope) => $scope._.a.textContent = "This shouldn't happen");
const $setup__script = _script("a0", ($scope) => $scope.c.textContent = "This is good");

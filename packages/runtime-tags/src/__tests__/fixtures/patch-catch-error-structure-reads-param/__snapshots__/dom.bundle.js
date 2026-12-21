// template.marko
const $else_content__input_label = /*@__PURE__*/ _closure_get_setup("a2", 5, ($scope) => _text($scope.a, $scope._._.d), ($scope) => $scope._._, "a5", 1);
const $else_content__setup = $else_content__input_label;
const $if_content__input_label = /*@__PURE__*/ _closure_get_setup("a1", 5, ($scope) => _text($scope.a, $scope._._.d), ($scope) => $scope._._, "a5", 0);
const $catch_content__if = /*@__PURE__*/ _if(0, "<b> </b>", "D ", $if_content__input_label, "<i> </i>", "D ", $else_content__setup);
const $catch_content__$params = ($scope, err) => $catch_content__if($scope, err?.status === 404 ? 0 : 1);
const $catch_content = _content$1("a0", "<!><!><!>", "b%", 0, $catch_content__$params);

// template.marko
const $catch_content__setup = ($scope) => _style_shell($scope, "a");
const $catch_content__err_message = /*@__PURE__*/ _const(3, ($scope) => _style_rule_item($scope.a, "--M_a", $scope.d));
const $catch_content__$params = ($scope, err) => $catch_content__err_message($scope, err?.message);
const $catch_content = _content$1("a0", "<style></style><div class=caught></div>", " ", $catch_content__setup, $catch_content__$params);

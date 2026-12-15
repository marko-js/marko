// tags/wrap.marko
const $fmt = ($scope) => (value) => $scope.e + ":" + value;
_bind_resume("b0 e", $fmt);

// template.marko
const $if_content__fmt = /*@__PURE__*/ _if_closure(1, 0, ($scope) => _text($scope.a, $scope._.e("x")), "a1");
const $wrap_content__if = /*@__PURE__*/ _if(1, "<p> </p>", "D ", $if_content__fmt);
const $wrap_content__open = /*@__PURE__*/ _fill_let("a2", 5, ($scope) => $wrap_content__if($scope, $scope.f ? 0 : 1));
const $wrap_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$wrap_content__open($scope, !$scope.f);
}));
const $wrap_content__setup = ($scope) => {
	$wrap_content__open($scope, false);
	$wrap_content__setup__script($scope);
};
const $wrap_content__$params = ($scope, $params2) => $wrap_content__fmt($scope, $params2[0].fmt);
const $wrap_content__fmt = /*@__PURE__*/ _const(4, $if_content__fmt);
const $wrap_content = _content$1("a3", "<button class=call>toggle</button><!><!>", " b%", $wrap_content__setup, $wrap_content__$params);

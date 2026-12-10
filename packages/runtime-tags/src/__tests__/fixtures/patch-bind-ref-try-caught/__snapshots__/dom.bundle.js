// tags/child.marko
const $setup__script$1 = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$scope.d.hold($scope.d.actions);
}));

// template.marko
function fail() {
	throw new Error("caught");
}
const $if_content__setup = ($scope) => _text($scope.a, fail());
const $catch_content = _content$1("a3", "<strong>caught</strong>");
const $try_content__if = /*@__PURE__*/ _if(1, " ", " ", $if_content__setup);
const $try_content__failed = /*@__PURE__*/ _closure_get(11, ($scope) => $try_content__if($scope, $scope._.j ? 0 : 1), "a6");
const $held = /*@__PURE__*/ _fill_let("a8", 7);
const $shown = _let(8, ($scope) => _text($scope.d, $scope.i));
const $failed = /*@__PURE__*/ _fill_let("a9", 9, /* @__PURE__ */ _closure($try_content__failed));
const $setup__script = _script("a7", ($scope) => {
	_on($scope.b, "click", function() {
		$failed($scope, true);
	});
	_on($scope.c, "click", function() {
		$shown($scope, $scope.h.read());
	});
});
const $hold = ($scope) => function(actions) {
	$held($scope._._, actions);
};
const $actions = ($scope) => () => $scope.d;
_resumed.a1 = $hold;
_bind_resume("a0 d", $actions);

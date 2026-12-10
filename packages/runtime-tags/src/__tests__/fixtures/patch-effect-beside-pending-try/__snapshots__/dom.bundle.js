// template.marko
const $await_content__$params = ($scope, v) => _text($scope.a, v);
const $placeholder_content = _content$1("a6", "<i>loading</i>");
const $await_content = /*@__PURE__*/ _await_content(0, "<b> </b>", "D ");
const $if_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $if_content__p = /*@__PURE__*/ _closure_get(15, ($scope) => $if_content__await_promise($scope, $scope._._.i), "a2", ($scope) => $scope._._);
const $if_content__setup = ($scope) => {
	$if_content__p($scope);
	$await_content($scope);
};
const $try_content__input_title__script = _script_patch("a3 ^g", ($scope) => console.log("in try", $scope._.g));
const $try_content__if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", $if_content__setup);
const $try_content__p = /*@__PURE__*/ _closure_get(15, ($scope) => $try_content__if($scope, $scope._.i ? 0 : 1), "a5");
const $pick__script = _script("a8", ($scope) => console.log("run", $scope.n()));
const $pick = /*@__PURE__*/ _const(13, $pick__script);
const $upper__OR__up__OR__low = /*@__PURE__*/ _or(12, ($scope) => $pick($scope, $scope.h ? $scope.k : $scope.l), "a9", 2);
const $upper = /*@__PURE__*/ _fill_let("a10", 7, $upper__OR__up__OR__low);
const $p = /*@__PURE__*/ _fill_let("a11", 8, /* @__PURE__ */ _closure($try_content__p, $if_content__p));
const $resolve = /*@__PURE__*/ _fill_let("a12", 9);
const $setup__script = _script("a7", ($scope) => {
	_on($scope.b, "click", function() {
		$upper($scope, !$scope.h);
	});
	_on($scope.c, "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.d, "click", function() {
		$scope.j("done");
	});
});
const $up = ($scope) => () => "U" + $scope.g;
const $low = ($scope) => () => "l" + $scope.g;
_bind_resume("a0 g", $up);
_bind_resume("a1 g", $low);

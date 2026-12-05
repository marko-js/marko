// template.marko
const $await_content2__$params = ($scope, w) => _text($scope.a, w);
const $await_content2 = /*@__PURE__*/ _await_content(1, "<em> </em>", "D ");
const $await_content__await_promise = /*@__PURE__*/ _await_promise(1, $await_content2__$params);
const $await_content__setup = $await_content2;
const $await_content__$params = ($scope, v) => {
	_text($scope.a, v?.name);
	$await_content__await_promise($scope, v?.inner);
};
const $await_content = /*@__PURE__*/ _await_content(0, "<b> </b><!><!>", "D l%", $await_content__setup);
const $if_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $if_content__value = /*@__PURE__*/ _if_closure(2, 0, ($scope) => $if_content__await_promise($scope, $scope._.d));
const $if_content__setup = ($scope) => {
	$if_content__value._($scope);
	$await_content($scope);
};
const $if = /*@__PURE__*/ _if(2, "<!><!><!>", "b%", $if_content__setup);
const $value = /*@__PURE__*/ _let(3, ($scope) => {
	$if($scope, $scope.d ? 0 : 1);
	$if_content__value($scope);
});
const $pattern2 = _action(/*@__PURE__*/ _let(5, ($scope) => {
	$load($scope, $scope.f[0]);
	$pending($scope, $scope.f[1]);
}), ($scope) => $scope.e, 1, "a1");
const $load__script = _script("a2", ($scope) => _on($scope.b, "click", $scope.g));
const $load = /*@__PURE__*/ _const(6, $load__script);
const $pending = /*@__PURE__*/ _const(7, ($scope) => _text($scope.a, $scope.h ? "pending" : "idle"));
const $loadFn2 = ($scope) => function() {
	const inner = new Promise((resolve) => {
		globalThis.settleInner = resolve;
	});
	$value($scope, new Promise((resolve) => {
		globalThis.settleOuter = () => resolve({
			name: "outer",
			inner
		});
	}));
};
_resumed.a0 = $loadFn2;

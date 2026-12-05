// template.marko
const $template = "<p> </p><button>load</button><!><!>";
const $walks = "D l b%c";
const $await_content2__$params = ($scope, w) => _text($scope["#text/0"], w);
const $await_content2 = /*@__PURE__*/ _await_content("#text/1", "<em> </em>", "D ");
const $await_content__await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content2__$params);
const $await_content__setup = $await_content2;
const $await_content__$params = ($scope, v) => {
	_text($scope["#text/0"], v?.name);
	$await_content__await_promise($scope, v?.inner);
};
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<b> </b><!><!>", "D l%", $await_content__setup);
const $if_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $if_content__value = /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $if_content__await_promise($scope, $scope._.value));
const $if_content__setup = ($scope) => {
	$if_content__value._($scope);
	$await_content($scope);
};
const $if = /*@__PURE__*/ _if("#text/2", "<!><!><!>", "b%", $if_content__setup);
const $value = /*@__PURE__*/ _let("value/3", ($scope) => {
	$if($scope, $scope.value ? 0 : 1);
	$if_content__value($scope);
});
const $pattern2 = _action_resume(/*@__PURE__*/ _let("$pattern/5", ($scope) => {
	$load($scope, $scope.$pattern[0]);
	$pending($scope, $scope.$pattern[1]);
}), ($scope) => $scope.$loadFn, 1, "__tests__/template.marko_0_$pattern#5/action");
const $loadFn3 = /*@__PURE__*/ _const("$loadFn", ($scope) => $pattern2($scope, $scope.$loadFn));
function $setup($scope) {
	$value($scope, null);
	$loadFn3($scope, $loadFn2($scope));
}
const $load__script = _script("__tests__/template.marko_0_load#6", ($scope) => _on($scope["#button/1"], "click", $scope.load));
const $load = /*@__PURE__*/ _const("load", $load__script);
const $pending = /*@__PURE__*/ _const("pending", ($scope) => _text($scope["#text/0"], $scope.pending ? "pending" : "idle"));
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
_resumed["__tests__/template.marko_0/loadFn2"] = $loadFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// template.marko
const $template = "<p><!> <!></p><button>save</button><!><!>";
const $walks = "D%c%l b%c";
const $await_content__$params = ($scope, v) => _text($scope["#text/0"], v);
const $placeholder_content = _content_resume("__tests__/template.marko_2*content", "<i>placeholder</i>");
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<b> </b>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__value = /*@__PURE__*/ _closure_get("value/16", ($scope) => $try_content__await_promise($scope, $scope._.value), 0, "__tests__/template.marko_1_value#0:4/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__value($scope);
	$await_content($scope);
};
const $value__closure = /*@__PURE__*/ _closure($try_content__value);
const $value = /*@__PURE__*/ _let("value/4", $value__closure);
const $label = /*@__PURE__*/ _draft("label/5", ($scope) => _text($scope["#text/0"], $scope.label));
const $pattern3 = _action_resume(/*@__PURE__*/ _let("$pattern/8", ($scope) => {
	$preview($scope, $scope.$pattern[0]);
	$loading($scope, $scope.$pattern[1]);
}), "__tests__/template.marko_0_$pattern#8/action", ($scope) => $scope.$previewFn, 1);
const $previewFn3 = /*@__PURE__*/ _const("$previewFn", ($scope) => $pattern3($scope, $scope.$previewFn));
const $try = /*@__PURE__*/ _try("#text/3", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/2"], "click", function() {
	$scope.save();
}));
function $setup($scope) {
	$value($scope, "first");
	$label($scope, "idle");
	$previewFn3($scope, $previewFn2($scope));
	$try($scope);
	$setup__script($scope);
}
const $pattern4 = _action_resume(/*@__PURE__*/ _let("$pattern2/12", ($scope) => {
	$save($scope, $scope.$pattern2[0]);
	$saving($scope, $scope.$pattern2[1]);
}), "__tests__/template.marko_0_$pattern2#12/action", ($scope) => $scope.$saveFn, 1);
const $saveFn3 = /*@__PURE__*/ _const("$saveFn", ($scope) => $pattern4($scope, $scope.$saveFn));
const $preview = /*@__PURE__*/ _const("preview", ($scope) => $saveFn3($scope, $saveFn2($scope)));
const $loading__OR__saving = /*@__PURE__*/ _or(15, ($scope) => _text($scope["#text/1"], $scope.saving || $scope.loading ? "pending" : "idle"));
const $loading = /*@__PURE__*/ _const("loading", $loading__OR__saving);
const $save = /*@__PURE__*/ _const("save");
const $saving = /*@__PURE__*/ _const("saving", $loading__OR__saving);
const $previewFn2 = ($scope) => function() {
	$label($scope, "saved");
	$value($scope, new Promise((resolve) => {
		globalThis.settle = resolve;
	}));
};
const $saveFn2 = ($scope) => async () => {
	$label($scope, "saving");
	await new Promise((resolve) => {
		globalThis.resume = resolve;
	});
	$scope.preview();
};
_resumed["__tests__/template.marko_0/previewFn2"] = $previewFn2;
_resumed["__tests__/template.marko_0/saveFn2"] = $saveFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

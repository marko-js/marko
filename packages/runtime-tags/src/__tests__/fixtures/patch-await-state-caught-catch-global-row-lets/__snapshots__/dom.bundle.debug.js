// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
function boom(msg) {
	throw new Error(msg);
}
const $for_content__x = /*@__PURE__*/ _for_closure("#text/0", ($scope) => _text($scope["#text/2"], $scope._.x), "__tests__/template.marko_4_x#3:2/setup", 11);
const $for_content__draft__script = _script("__tests__/template.marko_4_draft#5", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log($scope.draft);
});
const $for_content__draft = /*@__PURE__*/ _fill_let("__tests__/template.marko_4_draft#5/fill", "draft/5", ($scope) => {
	_text($scope["#text/1"], $scope.draft);
	$for_content__draft__script($scope);
});
const $for_content__setup__$global_label = /*@__PURE__*/ _fill_global_for("__tests__/template.marko_4_$global_label#0:19", "#text/0", ($scope) => $for_content__draft($scope, $scope.$global.label), "label");
const $for_content__setup__script = _script("__tests__/template.marko_4", ($scope) => _on($scope["#b/0"], "click", function() {
	$for_content__draft($scope, $scope.draft + "!");
}));
const $for_content__setup = ($scope) => {
	$for_content__x._($scope);
	$for_content__setup__$global_label($scope);
	$for_content__setup__script($scope);
};
const $for_content__$params = ($scope, row) => _attr($scope["#b/0"], "data-row", row);
const $await_content__for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<b><!>:<!></b>", " D%c%", $for_content__setup, $for_content__$params);
const $await_content__setup = ($scope) => $await_content__for($scope, [[1, 2]]);
const $await_content__x = /*@__PURE__*/ _const("x", $for_content__x);
const $await_content__$params = $await_content__x;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get("p/10", ($scope) => $catch_content__await_promise($scope, $scope._.p), "__tests__/template.marko_2_p#0:7/subscribe");
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content = _content_resume("__tests__/template.marko_2*content", "<!><!><!>", "b%", $catch_content__setup);
const $try_content__input_fail = /*@__PURE__*/ _closure_get("input_fail/9", ($scope) => _text($scope["#text/0"], $scope._.input_fail ? boom("x") : "ok"), "__tests__/template.marko_1_input_fail#0:6/subscribe");
const $try_content__setup = $try_content__input_fail;
const $p__closure = /*@__PURE__*/ _closure($catch_content__p);
const $p = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p#7/fill", "p/7", $p__closure);
const $input_promise = $p;
const $resolve = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_resolve#8/fill", "resolve/8", ($scope) => _attr($scope["#button/1"], "disabled", !$scope.resolve));
const $try = /*@__PURE__*/ _try("#text/2", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope["#button/1"], "click", function() {
		$scope.resolve("settled");
	});
});
function $setup($scope) {
	$resolve($scope);
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_fail($scope, input.fail);
};
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail);
const $input_fail = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

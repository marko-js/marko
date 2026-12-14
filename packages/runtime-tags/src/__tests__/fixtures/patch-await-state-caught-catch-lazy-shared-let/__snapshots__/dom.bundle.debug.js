// child.marko
const $template = "<b><!>:<!></b>";
const $walks = " D%c%l";
const $draft__script = _script("__tests__/child.marko_0_draft#7", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log($scope.draft);
});
const $draft = /*@__PURE__*/ _fill_let("__tests__/child.marko_0_draft#7/fill", "draft/7", ($scope) => {
	_text($scope["#text/1"], $scope.draft);
	$draft__script($scope);
});
const $input_label = $draft;
const $setup__script = _script("__tests__/child.marko_0", ($scope) => _on($scope["#b/0"], "click", function() {
	$draft($scope, $scope.draft + "!");
}));
const $setup = $setup__script;
const $input_x = ($scope, input_x) => _text($scope["#text/2"], input_x);
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_x($scope, input.x);
};
var child_default = /*@__PURE__*/ _template("__tests__/child.marko", $template, $walks, $setup, $input);

// outer.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(msg) {
	throw new Error(msg);
}
const $try_content__input_fail__OR__input_label = /*@__PURE__*/ _or(1, ($scope) => _text($scope["#text/0"], $scope._.input_fail ? boom("x") : $scope._.input_label), "__tests__/outer.marko_4_input_fail#0:4_input_label#0:5/setup");
const $try_content__input_fail = /*@__PURE__*/ _closure_get("input_fail/7", $try_content__input_fail__OR__input_label, "__tests__/outer.marko_4_input_fail#0:4/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__input_fail($scope);
	$try_content__input_label($scope);
};
const $try_content__input_label = /*@__PURE__*/ _closure_get("input_label/8", $try_content__input_fail__OR__input_label, "__tests__/outer.marko_4_input_label#0:5/subscribe");
const $if_content__input_label = /*@__PURE__*/ _closure_get("input_label/8", ($scope) => $input_label$1($scope["#childScope/0"], $scope._._._.input_label), "__tests__/outer.marko_3_input_label#0:5/subscribe", ($scope) => $scope._._._, "__tests__/outer.marko_0_input_label#5/subscribers", 0);
const $if_content__setup = ($scope) => {
	$if_content__input_label($scope);
	$if_content__x._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if_content__x = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_x($scope["#childScope/0"], $scope._.x), "__tests__/outer.marko_3_x#2:2/setup");
const $await_content__if = /*@__PURE__*/ _if("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $if_content__setup);
const $await_content__input_fail = /*@__PURE__*/ _closure_get("input_fail/7", ($scope) => $await_content__if($scope, $scope._._.input_fail ? 0 : 1), "__tests__/outer.marko_2_input_fail#0:4/subscribe", ($scope) => $scope._._, "__tests__/outer.marko_0_input_fail#4/subscribers", 0);
const $await_content__setup = $await_content__input_fail;
const $await_content__x = /*@__PURE__*/ _const("x", $if_content__x);
const $await_content__$params = $await_content__x;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $catch_content__input_p = /*@__PURE__*/ _closure_get("input_p/6", ($scope) => $catch_content__await_promise($scope, $scope._.input_p), "__tests__/outer.marko_1_input_p#0:3/subscribe", 0, "__tests__/outer.marko_0_input_p#3/subscribers", 0);
const $catch_content__setup = ($scope) => {
	$catch_content__input_p($scope);
	$await_content($scope);
};
const $catch_content = _content_resume("__tests__/outer.marko_1*content", "<!><!><!>", "b%", $catch_content__setup);
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => {
	$input_p($scope, input.p);
	$input_fail($scope, input.fail);
	$input_label($scope, input.label);
};
const $input_p__closure = /*@__PURE__*/ _closure($catch_content__input_p);
const $input_p = /*@__PURE__*/ _const("input_p", $input_p__closure);
const $input_fail__closure = /*@__PURE__*/ _closure($await_content__input_fail, $try_content__input_fail);
const $input_fail = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
const $input_label__closure = /*@__PURE__*/ _closure($if_content__input_label, $try_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var outer_default = /*@__PURE__*/ _template("__tests__/outer.marko", $template, "b%c", $setup, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=open>pend</button><button class=settle>settle</button>${_w0}<!><!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b b/${_w0}&%/&c`)($walks$1);
let $load_Outer_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:outer.marko.setup.mjs"));
let $load_Outer_tag_input_p = /*@__PURE__*/ _load_signal(($_) => import("./v:outer.marko.input_p.mjs"), "ready:__tests__/outer.marko");
let $load_Outer_tag_input_fail = /*@__PURE__*/ _load_signal(($_) => import("./v:outer.marko.input_fail.mjs"), "ready:__tests__/outer.marko");
let $load_Outer_tag_input_label = /*@__PURE__*/ _load_signal(($_) => import("./v:outer.marko.input_label.mjs"), "ready:__tests__/outer.marko");
const $p = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p#10/fill", "p/10", ($scope) => $load_Outer_tag_input_p($scope["#childScope/4"], $scope.p));
const $input_promise = $p;
const $resolve = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_resolve#11/fill", "resolve/11", ($scope) => _attr($scope["#button/1"], "disabled", !$scope.resolve));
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
	$setup$1($scope["#childScope/2"]);
	$input_x($scope["#childScope/2"], "first");
	$input_label$1($scope["#childScope/2"], "first");
	$load_Outer_setup($scope, $scope["#childScope/4"], $scope["#text/3"]);
	$resolve($scope);
	$setup__script($scope);
}
const $input_fail = ($scope, input_fail) => $load_Outer_tag_input_fail($scope["#childScope/4"], input_fail);
const $input_label = ($scope, input_label) => $load_Outer_tag_input_label($scope["#childScope/4"], input_label);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_fail($scope, input.fail);
	$input_label($scope, input.label);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// v:outer.marko.setup.js
const _ = [
	$template,
	"b%c",
	$setup
];

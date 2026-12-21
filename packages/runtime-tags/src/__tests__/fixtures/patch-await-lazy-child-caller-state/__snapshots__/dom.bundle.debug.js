// show-await.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $await_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/show-await.marko/subscribe/input_label#0", "input_label/5", ($scope) => _text($scope["#text/0"], $scope._.input_label));
const $await_content__setup = $await_content__input_label;
const $await_content__$params = ($scope, x) => _text($scope["#text/1"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p><!>:<!></p>", "D%c%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup = $await_content;
const $input_promise = $await_promise;
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_label($scope, input.label);
};
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var show_await_default = /*@__PURE__*/ _template("__tests__/show-await.marko", $template, "b%c", $setup, $input);

// template.marko
const $template = "<button class=open>inc</button><!><!>";
const $walks = " b%c";
let $load_ShowAwait_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:show-await.marko.setup.mjs"));
let $load_ShowAwait_tag_input_promise = /*@__PURE__*/ _load_signal(($_) => import("./v:show-await.marko.input_promise.mjs"), "ready:__tests__/show-await.marko");
let $load_ShowAwait_tag_input_label = /*@__PURE__*/ _load_signal(($_) => import("./v:show-await.marko.input_label.mjs"), "ready:__tests__/show-await.marko");
const $if_content__input_label = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_label#3", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $load_ShowAwait_tag_input_label($scope["#childScope/1"], $scope._.input_label)));
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$if_content__n._($scope);
	$load_ShowAwait_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
};
const $if_content__n = /*@__PURE__*/ _register("__tests__/template.marko/setup/n#4", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $load_ShowAwait_tag_input_promise($scope["#childScope/1"], Promise.resolve($scope._.n))));
const $n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#1", /*@__PURE__*/ _fill_let("n/6", $if_content__n));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 0);
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%/&", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_label($scope, input.label);
};
const $input_label = /*@__PURE__*/ _const("input_label", $if_content__input_label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// v:show-await.marko.setup.js
const _ = [
	$template,
	"b%c",
	$setup
];

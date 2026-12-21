// lazy.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content__OR__input_body = /*@__PURE__*/ _or_setup("__tests__/lazy.marko/setup/input_content+input_body#0", 5, ($scope) => $dynamicTag($scope, $scope.input_content, ($_) => ({ body: $scope.input_body })));
const $input_content = /*@__PURE__*/ _const("input_content", $input_content__OR__input_body);
const $input_body = /*@__PURE__*/ _const("input_body", $input_content__OR__input_body);
const $input = ($scope, input) => {
	$input_content($scope, input.content);
	$input_body($scope, input.body);
};
var lazy_default = /*@__PURE__*/ _template("__tests__/lazy.marko", $template, "b%c", 0, $input);

// template.marko
const $template = "<output id=out></output><!><!>";
const $walks = "b%/&c";
let $load_Lazy_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:lazy.marko.setup.mjs"));
let $load_Lazy_tag_input_content = /*@__PURE__*/ _load_signal(($_) => import("./v:lazy.marko.input_content.mjs"), "ready:__tests__/lazy.marko");
let $load_Lazy_tag_input_body = /*@__PURE__*/ _load_signal(($_) => import("./v:lazy.marko.input_body.mjs"), "ready:__tests__/lazy.marko");
const $Lazy_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $Lazy_content__$params = ($scope, $params2) => $Lazy_content__dynamicTag($scope, $params2[0].body);
const $Lazy_content = _content_resume("__tests__/template.marko/content#4", "<!><!><!>", "b%", 0, $Lazy_content__$params);
const $Hidden_content = _content_resume("__tests__/template.marko/content#3", "<p>hidden</p>");
const $Shown_content__input_title = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_title#2", "input_title/8", ($scope) => _text($scope["#text/1"], $scope._.input_title), 0, "__tests__/template.marko/subscribers/input_title#6", 0);
const $Shown_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	document.getElementById("out").textContent = "v:" + $scope._.input_title;
}));
const $Shown_content__setup = ($scope) => {
	$Shown_content__input_title($scope);
	$Shown_content__setup__script($scope);
};
const $Shown_content = _content_resume("__tests__/template.marko/content#0", "<button class=call> </button>", " D ", $Shown_content__setup);
const $input_title__OR__Shown__OR__Hidden = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_title+Shown+Hidden#5", 7, ($scope) => $load_Lazy_tag_input_body($scope["#childScope/1"], $scope.input_title === "b" ? $scope.Hidden : $scope.Shown), 2);
const $Shown = /*@__PURE__*/ _const("Shown", $input_title__OR__Shown__OR__Hidden);
const $Hidden = /*@__PURE__*/ _const("Hidden", $input_title__OR__Shown__OR__Hidden);
function $setup($scope) {
	$load_Lazy_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
	$load_Lazy_tag_input_content($scope["#childScope/1"], $Lazy_content($scope));
	$Shown($scope, { content: $Shown_content($scope) });
	$Hidden($scope, { content: $Hidden_content($scope) });
}
const $input_title__closure = /*@__PURE__*/ _closure($Shown_content__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => {
	$input_title__OR__Shown__OR__Hidden($scope);
	$input_title__closure($scope);
});
const $input = ($scope, input) => $input_title($scope, input.title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// v:lazy.marko.setup.js
const _ = [
	$template,
	"b%c",
	$setup
];

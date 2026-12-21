// tags/inner.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content = $dynamicTag;
const $input = ($scope, input) => $input_content($scope, input.content);
var inner_default = /*@__PURE__*/ _template("__tests__/tags/inner.marko", $template, "b%c", 0, $input);

// tags/outer.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content = $dynamicTag;
const $input = ($scope, input) => $input_content($scope, input.content);
var outer_default = /*@__PURE__*/ _template("__tests__/tags/outer.marko", $template, "b%c", 0, $input);

// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%/&b%/&c";
let $load_Inner_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:inner.marko.setup.mjs"));
let $load_Inner_tag_input_content = /*@__PURE__*/ _load_signal(($_) => import("./v:inner.marko.input_content.mjs"), "ready:__tests__/tags/inner.marko");
let $load_Outer_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:outer.marko.setup.mjs"));
let $load_Outer_tag_input_content = /*@__PURE__*/ _load_signal(($_) => import("./v:outer.marko.input_content.mjs"), "ready:__tests__/tags/outer.marko");
const $Inner_content2__b__script = _script("__tests__/template.marko/effect/b#8", ($scope) => console.log($scope._.b));
const $Inner_content2__b = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/b#9", "b/8", $Inner_content2__b__script);
const $Inner_content2__setup = $Inner_content2__b;
const $Inner_content2 = /*@__PURE__*/ _content("__tests__/template.marko/content#7", 0, 0, $Inner_content2__setup);
const $Inner_content__a__script = _script("__tests__/template.marko/effect/a#5", ($scope) => console.log($scope._.a));
const $Inner_content__a = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/a#6", "a/8", $Inner_content__a__script);
const $Inner_content__setup = $Inner_content__a;
const $Inner_content = /*@__PURE__*/ _content("__tests__/template.marko/content#4", 0, 0, $Inner_content__setup);
const $Outer_content2__b__closure = /*@__PURE__*/ _closure($Inner_content2__b);
const $Outer_content2__b = _fill_resume("__tests__/template.marko/fill/b#11", /*@__PURE__*/ _fill_let("b/2", $Outer_content2__b__closure));
const $Outer_content2__input_a = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_a#3", "input_a/7", ($scope) => $Outer_content2__b($scope, $scope._.input_a));
const $Outer_content2__setup = ($scope) => {
	$Outer_content2__input_a($scope);
	$load_Inner_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
	$load_Inner_tag_input_content($scope["#childScope/1"], $Inner_content2($scope));
};
const $Outer_content2 = /*@__PURE__*/ _content("__tests__/template.marko/content#2", "<!><!><!>", "b%/&", $Outer_content2__setup);
const $Outer_content__a__closure = /*@__PURE__*/ _closure($Inner_content__a);
const $Outer_content__a = _fill_resume("__tests__/template.marko/fill/a#10", /*@__PURE__*/ _fill_let("a/2", $Outer_content__a__closure));
const $Outer_content__input_a = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_a#1", "input_a/7", ($scope) => $Outer_content__a($scope, $scope._.input_a));
const $Outer_content__setup = ($scope) => {
	$Outer_content__input_a($scope);
	$load_Inner_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
	$load_Inner_tag_input_content($scope["#childScope/1"], $Inner_content($scope));
};
const $Outer_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", "<!><!><!>", "b%/&", $Outer_content__setup);
function $setup($scope) {
	$load_Outer_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
	$load_Outer_tag_input_content($scope["#childScope/1"], $Outer_content($scope));
	$load_Outer_setup($scope, $scope["#childScope/3"], $scope["#text/2"]);
	$load_Outer_tag_input_content($scope["#childScope/3"], $Outer_content2($scope));
}
const $input = ($scope, input) => $input_a($scope, input.a);
const $input_a__closure = /*@__PURE__*/ _closure($Outer_content__input_a, $Outer_content2__input_a);
const $input_a = /*@__PURE__*/ _const("input_a", $input_a__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/v:inner.marko.setup.js
const _ = [
	$template,
	"b%c",
	$setup
];

// tags/v:outer.marko.setup.js
const _ = [
	$template,
	"b%c",
	$setup
];

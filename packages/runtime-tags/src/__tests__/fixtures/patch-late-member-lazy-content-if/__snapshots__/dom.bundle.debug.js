// child.marko
const $template = "<div><!></div>";
const $walks = "D%l";
const $setup = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content = $dynamicTag;
const $input = ($scope, input) => $input_content($scope, input.content);
var child_default = /*@__PURE__*/ _template("__tests__/child.marko", $template, "D%l", 0, $input);

// template.marko
const $template = "<button>t</button><!><!>";
const $walks = " b%/&c";
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
let $load_Child_tag_input_content = /*@__PURE__*/ _load_signal(($_) => import("./v:child.marko.input_content.mjs"), "ready:__tests__/child.marko");
const $if_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#3", "input_label/7", ($scope) => _text($scope["#text/0"], $scope._._.input_label), ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_label#5", 0);
const $if_content__setup = $if_content__input_label;
const $Child_content__if = /*@__PURE__*/ _if("#text/0", "<span> </span>", "D ", $if_content__setup);
const $Child_content__open = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/open#2", "open/8", ($scope) => $Child_content__if($scope, $scope._.open ? 0 : 1));
const $Child_content__setup = $Child_content__open;
const $Child_content = /*@__PURE__*/ _content("__tests__/template.marko/content#1", "<!><!><!>", "b%", $Child_content__setup);
const $open__closure = /*@__PURE__*/ _closure($Child_content__open);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#4", /*@__PURE__*/ _fill_let("open/6", $open__closure));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$load_Child_setup($scope, $scope["#childScope/2"], $scope["#text/1"]);
	$load_Child_tag_input_content($scope["#childScope/2"], $Child_content($scope));
	$open($scope, true);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_label($scope, input.label);
const $input_label__closure = /*@__PURE__*/ _closure($if_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// v:child.marko.setup.js
const _ = [
	$template,
	"D%l",
	$setup
];

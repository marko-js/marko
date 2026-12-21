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
const $template = "<button>+</button><!><!>";
const $walks = " b%/&c";
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
let $load_Child_tag_input_content = /*@__PURE__*/ _load_signal(($_) => import("./v:child.marko.input_content.mjs"), "ready:__tests__/child.marko");
const $Child_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#3", "input_label/8", ($scope) => _text($scope["#text/1"], $scope._.input_label));
const $Child_content__setup = ($scope) => {
	$Child_content__input_label($scope);
	$Child_content__count($scope);
};
const $Child_content__count = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/count#4", "count/9", ($scope) => _text($scope["#text/0"], $scope._.count));
const $Child_content = /*@__PURE__*/ _content("__tests__/template.marko/content#2", "<b> </b><i> </i>", "D lD ", $Child_content__setup);
const $count__closure = /*@__PURE__*/ _closure($Child_content__count);
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#5", /*@__PURE__*/ _fill_let("count/6", $count__closure));
const $tick__script = _script("__tests__/template.marko/effect/tick#1", ($scope) => _lifecycle($scope, {
	onMount: function() {
		$tick($scope, +$scope.tick + 1);
	},
	onUpdate: function() {
		$tick($scope, +$scope.tick + 1);
	}
}));
const $tick = /*@__PURE__*/ _fill("__tests__/template.marko/fill/tick#6", /*@__PURE__*/ _fill_let("tick/7", $tick__script));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$load_Child_setup($scope, $scope["#childScope/2"], $scope["#text/1"]);
	$load_Child_tag_input_content($scope["#childScope/2"], $Child_content($scope));
	$count($scope, 0);
	$tick($scope, 0);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_label($scope, input.label);
const $input_label__closure = /*@__PURE__*/ _closure($Child_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// v:child.marko.setup.js
const _ = [
	$template,
	"D%l",
	$setup
];

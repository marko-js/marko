// card.marko
const $template$1 = "<div><!></div>";
const $walks$1 = "D%l";
const $setup$1 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag$1 = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content = $dynamicTag$1;
const $input = ($scope, input) => $input_content($scope, input.content);
var card_default = /*@__PURE__*/ _template("__tests__/card.marko", $template$1, "D%l", 0, $input);

// child.marko
const $template = "<button class=toggle>toggle</button><!><!>";
const $walks = " b%c";
const $nativeaCard_content = _content_resume("__tests__/child.marko/content#1", "body");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1", $nativeaCard_content);
const $native = /*@__PURE__*/ _let("native/2", ($scope) => $dynamicTag($scope, $scope.native ? "a" : card_default));
const $setup__script = _script("__tests__/child.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$native($scope, !$scope.native);
}));
function $setup($scope) {
	$native($scope, true);
	$setup__script($scope);
}
var child_default = /*@__PURE__*/ _template("__tests__/child.marko", $template, $walks, $setup);

// template.marko
const $template = "<button class=load>load</button><!><!><!>";
const $walks = "b%b%/&c";
const $load_Child_trigger = /*@__PURE__*/ _load_trigger("ready:__tests__/child.marko", /*@__PURE__*/ _load_event_trigger("click", ".load"));
let $load_Child_setup = /*@__PURE__*/ _load_setup(/*@__PURE__*/ $load_Child_trigger(($_) => import("./v:child.marko.setup.mjs")));
const $if_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#span/0"], "click", function() {
	$show($scope._, !$scope._.show);
}));
const $if_content__setup = $if_content__setup__script;
const $if = /*@__PURE__*/ _if("#text/0", "<span>eager</span>", " ", $if_content__setup);
const $show = /*@__PURE__*/ _let("show/3", ($scope) => $if($scope, $scope.show ? 0 : 1));
function $setup($scope) {
	$load_Child_setup($scope, $scope["#childScope/2"], $scope["#text/1"]);
	$show($scope, true);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// v:child.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];

// template.marko
const $template = "<main><!></main>";
const $walks = "D%/&l";
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
function $setup($scope) {
	$load_Child_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// child.marko
const $template = "<button> </button>";
const $walks = " D l";
const $count__$global_brand = /*@__PURE__*/ _fill_global("__tests__/child.marko/global/$global_brand#1", /*@__PURE__*/ _global_or(3, ($scope) => _text($scope["#text/1"], _debug_global_read($scope.$global, "brand") + ":" + $scope.count)), "brand");
const $count = /*@__PURE__*/ _fill("__tests__/child.marko/fill/count#2", /*@__PURE__*/ _fill_let("count/2", $count__$global_brand));
const $setup__script = _script("__tests__/child.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
var child_default = /*@__PURE__*/ _template("__tests__/child.marko", $template, $walks, $setup);

// v:child.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];

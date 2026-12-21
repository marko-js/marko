// template.marko
const $template = "<main><!></main>";
const $walks = "D%/&l";
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
function $setup($scope) {
	$load_Child_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// child.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%c";
const $for_content__setup__$global_brand = /*@__PURE__*/ _fill_global("__tests__/child.marko/global/$global_brand#3", ($scope) => _text($scope["#text/1"], $scope.$global.brand), "brand");
const $for_content__setup = $for_content__setup__$global_brand;
const $for_content__$params = ($scope, x) => _text($scope["#text/0"], x);
const $if_content__for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<i><!><!></i>", "D%b%", $for_content__setup, $for_content__$params);
const $if_content__setup = ($scope) => $if_content__for($scope, [[1, 2]]);
const $if = /*@__PURE__*/ _if("#text/2", "<!><!><!>", "b%", $if_content__setup);
const $on = _fill_resume("__tests__/child.marko/fill/on#1", /*@__PURE__*/ _fill_let("on/3", ($scope) => $if($scope, $scope.on ? 0 : 1)));
const $count = /*@__PURE__*/ _fill("__tests__/child.marko/fill/count#2", /*@__PURE__*/ _fill_let("count/4", ($scope) => _text($scope["#text/1"], $scope.count)));
const $setup__script = _script("__tests__/child.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$on($scope, true);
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

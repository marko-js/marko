// track.ts
function track(where, value) {
	console.log(where, value);
	return value;
}

// template.marko
const $template = "<button>+</button><ul></ul>";
const $walks = " b b";
const $for_content__setup__$global_o = /*@__PURE__*/ _fill_global_for(/*@__PURE__*/ _global_path("__tests__/template.marko/global/$global_o#2"), "#ul/1", ($scope) => _text($scope["#text/0"], track("li", $scope.$global.o.x)), "o", "x", 0);
const $for_content__setup = $for_content__setup__$global_o;
const $for = /*@__PURE__*/ _for_until_unkeyed("#ul/1", "<li> </li>", "D ", $for_content__setup);
const $n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#1", /*@__PURE__*/ _fill_let("n/2", ($scope) => $for($scope, [$scope.n])));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 1);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

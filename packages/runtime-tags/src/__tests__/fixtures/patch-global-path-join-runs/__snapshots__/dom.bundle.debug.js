// track.ts
function track(where, value) {
	console.log(where, value);
	return value;
}

// template.marko
const $template = "<button>t</button><!><!>";
const $walks = " b%c";
const $if_content__setup__$global_o = /*@__PURE__*/ _fill_global(/*@__PURE__*/ _global_path("__tests__/template.marko/global/$global_o#2"), ($scope) => _text($scope["#text/0"], track("p", $scope.$global.o.x)), "o", "x", 0);
const $if_content__setup = $if_content__setup__$global_o;
const $if = /*@__PURE__*/ _if("#text/1", "<p> </p>", "D ", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/2", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

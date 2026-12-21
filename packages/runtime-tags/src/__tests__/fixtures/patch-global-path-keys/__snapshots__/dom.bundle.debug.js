// template.marko
const $template = "<button>t</button><!><!>";
const $walks = " b%c";
const $if_content__setup__$global_o = /*@__PURE__*/ _fill_global(/*@__PURE__*/ _global_path("__tests__/template.marko/global/$global_o#2"), ($scope) => {
	_text($scope["#text/0"], $scope.$global.o.x.toUpperCase());
	_text($scope["#text/1"], $scope.$global.o.list.length);
	_text($scope["#text/2"], $scope.$global.o["a.b"]);
}, "o", "x", 0, "o", "list", "length", 0, "o", "a.b", 0);
const $if_content__setup__$global_c_d = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_c_d#3", ($scope) => _text($scope["#text/3"], $scope.$global["c.d"]), "c.d");
const $if_content__setup__$global_p = /*@__PURE__*/ _fill_global(/*@__PURE__*/ _global_path("__tests__/template.marko/global/$global_p#4"), ($scope) => _text($scope["#text/4"], $scope.$global.p?.x), "p", "x", 0);
const $if_content__setup = ($scope) => {
	$if_content__setup__$global_o($scope);
	$if_content__setup__$global_c_d($scope);
	$if_content__setup__$global_p($scope);
};
const $if = /*@__PURE__*/ _if("#text/1", "<p> </p><b> </b><i> </i><u> </u><s> </s>", "D lD lD lD lD ", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/2", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

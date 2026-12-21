// template.marko
const $template = "<output id=out></output><!><button class=inc>inc</button>";
const $walks = "b%b b";
const $for_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	document.getElementById("out").textContent = $scope.v;
}));
const $for_content__setup = $for_content__setup__script;
const $for_content__v = /*@__PURE__*/ _const("v");
const $for_content__$params = $for_content__v;
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<button class=call>call</button>", " ", $for_content__setup, $for_content__$params);
const $n = /*@__PURE__*/ _let("n/2", ($scope) => $for($scope, [[(() => "v:" + $scope.n)()]]));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 0);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

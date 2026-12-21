// template.marko
const $template = "<!><!><div class=log> </div>";
const $walks = "b%bD l";
const $for_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$log($scope._, `${$scope._.log}[${$scope.label}]`);
}));
const $for_content__setup = $for_content__setup__script;
const $for_content__label = /*@__PURE__*/ _const("label");
const $for_content__$params = $for_content__label;
const $log = /*@__PURE__*/ _let("log/2", ($scope) => _text($scope["#text/1"], $scope.log));
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<button>pick</button>", " ", $for_content__setup, $for_content__$params);
function $setup($scope) {
	$log($scope, "");
	$for($scope, [["a", "b"]]);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $if_content__out = /*@__PURE__*/ _register("__tests__/template.marko/setup/out#4", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], $scope._.out)));
const $if_content__setup = $if_content__out;
const $for_content__if = /*@__PURE__*/ _if("#text/0", "<b> </b>", "D ", $if_content__setup);
const $for_content__on = /*@__PURE__*/ _for_closure("#text/0", ($scope) => $for_content__if($scope, $scope._.on ? 0 : 1), 5);
const $for_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$for_content__obj($scope, {
		k: "K",
		v: false
	});
}));
const $for_content__setup = ($scope) => {
	$for_content__on._($scope);
	$for_content__setup__script($scope);
};
const $for_content__out = /*@__PURE__*/ _const("out", $if_content__out);
const $for_content__m__OR__a = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/m+a#2", 11, ($scope) => $for_content__out($scope, $scope.m + $scope.a));
const $for_content__m = /*@__PURE__*/ _const("m", $for_content__m__OR__a);
const $for_content__k__OR__v = ($scope) => $for_content__m($scope, $scope.v ? $scope.k : "x");
const $for_content__obj = _let("obj/6", ($scope) => {
	$for_content__k($scope, $scope.obj.k);
	$for_content__v($scope, $scope.obj.v);
	$for_content__k__OR__v($scope);
});
const $for_content__k = /*@__PURE__*/ _const("k");
const $for_content__v = /*@__PURE__*/ _const("v");
const $for_content__a = /*@__PURE__*/ _const("a", $for_content__m__OR__a);
const $for_content__$params = ($scope, row) => {
	$for_content__obj($scope, row?.o);
	$for_content__a($scope, row?.a + "");
};
const $on = /*@__PURE__*/ _const("on");
function $setup($scope) {
	$on($scope, true);
}
const $for = /*@__PURE__*/ _for_of("#text/0", "<!><!><button>flip</button>", "b%b ", $for_content__setup, $for_content__$params);
const $input_rows = ($scope, input_rows) => $for($scope, [input_rows, "id"]);
const $input = ($scope, input) => $input_rows($scope, input.rows);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);

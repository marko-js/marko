// tags/show-label.marko
const $template = "<i> </i><u> </u>";
const $walks = "D lD l";
function rendered$1(where, value) {
	console.log(where, value);
	return value;
}
const $setup__$global_label = /*@__PURE__*/ _fill_global("c1", ($scope) => _text($scope.a, rendered$1("created", $scope.$.label)), "label");
const $setup__$global_brand__script = _fill_global("c0", _script_patch("c0", ($scope) => console.log("created effect", $scope.$.brand)), "brand");
const $setup__$global_brand = /*@__PURE__*/ _fill_global("c2", ($scope) => {
	_text($scope.b, rendered$1("created brand", $scope.$.brand));
	$setup__$global_brand__script($scope);
}, "brand");
function $setup($scope) {
	$setup__$global_label($scope);
	$setup__$global_brand($scope);
}
var show_label_default = /*@__PURE__*/ _template("c", $template, $walks, $setup);

// tags/v:show-label.marko.register-default.js
_resumed.c = show_label_default;

// tags/holder.marko
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(1);
const $Tag = _let(2, ($scope) => $dynamicTag($scope, $scope.c));
const $setup__script$1 = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$Tag($scope, null);
}));

// template.marko
function rendered(where, value) {
	console.log(where, value);
	return value;
}
const $if_content__setup__$global_label = /*@__PURE__*/ _fill_global("a3", ($scope) => _text($scope.a, rendered("document", $scope.$.label)), "label");
const $if_content__setup__$global_brand__script = _fill_global("a1", _script_patch("a1", ($scope) => console.log("document effect", $scope.$.brand)), "brand");
const $if_content__setup__$global_brand = /*@__PURE__*/ _fill_global("a1", ($scope) => {
	_text($scope.b, rendered("document brand", $scope.$.brand));
	$if_content__setup__$global_brand__script($scope);
}, "brand");
const $if_content__setup = ($scope) => {
	$if_content__setup__$global_label($scope);
	$if_content__setup__$global_brand($scope);
};
const $if = /*@__PURE__*/ _if(1, "<em> </em><b> </b>", "D lD ", $if_content__setup);
const $open = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(6, ($scope) => $if($scope, $scope.g ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.g);
}));

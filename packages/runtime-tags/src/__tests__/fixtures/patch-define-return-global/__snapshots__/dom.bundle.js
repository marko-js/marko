// tags/member.marko
const $template$1 = "";
const $walks$1 = "";
const $input_name = /*@__PURE__*/ _const(2, ($scope) => _return($scope, $scope.c));
const $input = ($scope, input) => $input_name($scope, input.name);
var member_default = /*@__PURE__*/ _template("c", "", "", 0, $input);

// tags/guest.marko
const $template = "";
const $walks = "";
function $setup($scope) {
	_return($scope, "Guest");
}
var guest_default = /*@__PURE__*/ _template("b", "", "", $setup);

// template.marko
const $Label_content__walks = "b1c";
const $Label_content__template = "<!><!><!>";
const $if_content__label = /*@__PURE__*/ _var_resume("a3", ($scope, label) => _text($scope.c, label));
const $if_content__setup__$global_name = /*@__PURE__*/ _fill_global("a5", ($scope) => $Label_content__name($scope.a, $scope.$.name), "name");
const $if_content__setup = ($scope) => {
	_var($scope, 0, $if_content__label);
	$if_content__setup__$global_name($scope);
};
const $Label_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0, 0, ($_) => $Label_content__text);
const $Label_content__text = _var_resume("a1", /*@__PURE__*/ _const(5, ($scope) => _return($scope, $scope.f)));
const $Label_content__name = ($scope, name) => $Label_content__dynamicTag($scope, name ? member_default : guest_default, ($_) => ({ name }));
const $if = /*@__PURE__*/ _if(1, /*@__PURE__*/ ((_w0) => `<!>${_w0}<p> </p>`)($Label_content__template), /*@__PURE__*/ ((_w0) => `b0${_w0}&D l`)($Label_content__walks), $if_content__setup);
const $visible = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$visible($scope, !$scope.c);
}));

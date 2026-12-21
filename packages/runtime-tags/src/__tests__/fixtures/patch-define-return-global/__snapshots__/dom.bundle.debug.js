// tags/member.marko
const $template$2 = "";
const $walks$2 = "";
const $setup$2 = ($_) => {};
const $input_name = /*@__PURE__*/ _const("input_name", ($scope) => _return($scope, $scope.input_name));
const $input = ($scope, input) => $input_name($scope, input.name);
var member_default = /*@__PURE__*/ _template("__tests__/tags/member.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input));

// tags/guest.marko
const $template$1 = "";
const $walks$1 = "";
function $setup$1($scope) {
	_return($scope, "Guest");
}
var guest_default = /*@__PURE__*/ _template("__tests__/tags/guest.marko", "", "", /*@__PURE__*/ _debug_return_setup($setup$1));

// template.marko
const $Label_content__walks = "b1c";
const $Label_content__template = "<!><!><!>";
const $template = "<button>Toggle</button><!><!>";
const $walks = " b%c";
const $if_content__label = /*@__PURE__*/ _var_from_global("__tests__/template.marko/var/label#3", ($scope, label) => _text($scope["#text/2"], label));
const $if_content__setup__$global_name = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_name#5", ($scope) => $Label_content__name($scope["#childScope/0"], $scope.$global.name), "name");
const $if_content__setup = ($scope) => {
	_var($scope, "#childScope/0", $if_content__label);
	$if_content__setup__$global_name($scope);
};
const $Label_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $Label_content__text);
const $Label_content__text = _var_resume("__tests__/template.marko/var/text#1", /*@__PURE__*/ _const("text", ($scope) => _return($scope, $scope.text)));
const $Label_content__name = ($scope, name) => $Label_content__dynamicTag($scope, name ? member_default : guest_default, ($_) => ({ name }));
const $Label_content__$params = ($scope, $params2) => $Label_content__$temp($scope, $params2[0]);
const $Label_content__$temp = ($scope, $temp) => $Label_content__name($scope, $temp.name);
const $if = /*@__PURE__*/ _if("#text/1", /*@__PURE__*/ ((_w0) => `<!>${_w0}<p> </p>`)($Label_content__template), /*@__PURE__*/ ((_w0) => `b0${_w0}&D l`)($Label_content__walks), $if_content__setup);
const $visible = /*@__PURE__*/ _fill("__tests__/template.marko/fill/visible#4", /*@__PURE__*/ _fill_let("visible/2", ($scope) => $if($scope, $scope.visible ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$visible($scope, !$scope.visible);
}));
function $setup($scope) {
	$visible($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

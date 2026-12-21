// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<p> </p>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `0&D l/${_w0}&`)($walks$1);
const $Greeting_content__name = /*@__PURE__*/ _const("name", ($scope) => _return($scope, "Hello " + $scope.name));
const $Greeting_content__$params = ($scope, $params2) => $Greeting_content__$temp($scope, $params2[0]);
const $Greeting_content__$temp = ($scope, $temp) => $Greeting_content__name($scope, $temp.name);
const $message = /*@__PURE__*/ _var_from_global("__tests__/template.marko/var/message#0", ($scope, message) => _text($scope["#text/2"], message));
const $setup__$global_name = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_name#2", ($scope) => $Greeting_content__name($scope["#childScope/0"], $scope.$global.name), "name");
function $setup($scope) {
	$input_showName($scope["#childScope/3"], true);
	_var($scope, "#childScope/0", $message);
	$setup__$global_name($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// tags/member.marko
const $template$1 = "";
const $walks$1 = "";
const $setup__$global_name = /*@__PURE__*/ _fill_global("__tests__/tags/member.marko/global/$global_name#0", ($scope) => _return($scope, $scope.$global.name), "name");
const $setup$1 = $setup__$global_name;
var member_default = /*@__PURE__*/ _template("__tests__/tags/member.marko", "", "", /*@__PURE__*/ _debug_return_setup($setup$1));

// tags/profile.marko
const $template = "<!><!><p> </p>";
const $walks = "b1bD l";
const $setup = ($_) => {};
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $name);
const $name = _var_resume("__tests__/tags/profile.marko/var/name#0", ($scope, name) => _text($scope["#text/2"], name));
const $input_showName = ($scope, input_showName) => $dynamicTag($scope, input_showName && member_default);
const $input = ($scope, input) => $input_showName($scope, input.showName);
var profile_default = /*@__PURE__*/ _template("__tests__/tags/profile.marko", $template, $walks, 0, $input);

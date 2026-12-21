// tags/user-info.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = ($_) => {};
const $input_user$1 = /*@__PURE__*/ _const("input_user", ($scope) => _return($scope, $scope.input_user));
const $input$1 = ($scope, input) => $input_user$1($scope, input.user);
var user_info_default = /*@__PURE__*/ _template("__tests__/tags/user-info.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$1));

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=inc> </button>${_w0}<p> </p><!><!>`)("");
const $walks = /*@__PURE__*/ ((_w0) => ` D 0${_w0}&lD l%c`)("");
const $if_content__input_user = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_user2#5", /*@__PURE__*/ _if_closure("#text/5", 0, ($scope) => $input_user$1($scope["#childScope/0"], $scope._.input_user2)));
const $if_content__setup = ($scope) => {
	$if_content__input_user._($scope);
	_var($scope, "#childScope/0", $if_content__info);
};
const $if_content__info = _var_resume("__tests__/template.marko/var/info2#2", ($scope, info2) => _text($scope["#text/2"], info2?.name));
const $n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#3", /*@__PURE__*/ _fill_let("n/11", ($scope) => _text($scope["#text/1"], $scope.n)));
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	_var($scope, "#childScope/2", $info);
	$n($scope, 0);
	$setup__script($scope);
}
const $info = _var_resume("__tests__/template.marko/var/info#0", ($scope, info) => _text($scope["#text/4"], info?.name));
const $input_user = ($scope, input_user) => $input_user$1($scope["#childScope/2"], input_user);
const $if = /*@__PURE__*/ _if("#text/5", /*@__PURE__*/ ((_w0) => `${_w0}<p> </p>`)(""), /*@__PURE__*/ ((_w0) => `0${_w0}&D l`)(""), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_user($scope, input.user);
	$input_show($scope, input.show);
	$input_user2($scope, input.user2);
};
const $input_user2 = /*@__PURE__*/ _const("input_user2", $if_content__input_user);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

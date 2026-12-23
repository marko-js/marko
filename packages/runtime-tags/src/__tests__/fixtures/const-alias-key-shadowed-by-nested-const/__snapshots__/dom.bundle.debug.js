// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__user_friend = /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => _text($scope["#text/0"], $scope._.user_friend));
const $if_content__setup = ($scope) => {
	$if_content__user_friend._($scope);
	$if_content__$name._($scope);
};
const $if_content__$name = /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => _text($scope["#text/1"], $scope._.$name));
const $for_content__attrs__script = _script("__tests__/template.marko/effect/attrs#0", ($scope) => _attrs_script($scope, "#p/0"));
const $for_content__attrs = /*@__PURE__*/ _const("attrs", ($scope) => {
	_attrs($scope, "#p/0", $scope.attrs);
	$for_content__attrs__script($scope);
});
const $for_content__$name = /*@__PURE__*/ _const("$name", ($scope) => {
	_text($scope["#text/1"], $scope.$name);
	$if_content__$name($scope);
});
const $for_content__if = /*@__PURE__*/ _if("#text/2", "<p><!> knows <!></p>", "D%c%", $if_content__setup);
const $for_content__user_friend = /*@__PURE__*/ _const("user_friend", ($scope) => {
	$for_content__if($scope, $scope.user_friend ? 0 : 1);
	$if_content__user_friend($scope);
});
const $for_content__$params = ($scope, user) => $for_content__user($scope, user);
const $for_content__user = ($scope, user) => {
	$for_content__attrs($scope, (({ name, ...attrs }) => attrs)(user));
	$for_content__user_friend($scope, user.friend);
	$for_content__$name($scope, user.name);
};
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<p> </p><!><!>", " D l%", 0, $for_content__$params);
const $input_users = ($scope, input_users) => $for($scope, [input_users]);
const $input = ($scope, input) => $input_users($scope, input.users);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);

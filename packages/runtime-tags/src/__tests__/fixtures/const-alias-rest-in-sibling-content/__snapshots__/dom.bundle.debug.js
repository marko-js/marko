// template.marko
const $Card_content__walks = " D l";
const $Card_content__template = "<b> </b>";
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content2__setup = ($scope) => {
	$scope["#childScope/0"]._ = $scope._;
	$Card_content__setup($scope["#childScope/0"]);
};
const $Card_content__user_name = /*@__PURE__*/ _closure_get("user_name/9", ($scope) => _text($scope["#text/1"], $scope._.user_name), 0, "__tests__/template.marko/subscribe/user_name#4");
const $Card_content__setup = ($scope) => {
	$Card_content__user_name($scope);
	$Card_content__cardAttrs($scope);
};
const $Card_content__cardAttrs__script = _script("__tests__/template.marko/effect/cardAttrs#3", ($scope) => _attrs_script($scope, "#b/0"));
const $Card_content__cardAttrs = /*@__PURE__*/ _closure_get("cardAttrs/11", ($scope) => {
	_attrs($scope, "#b/0", $scope._.cardAttrs);
	$Card_content__cardAttrs__script($scope);
}, 0, "__tests__/template.marko/subscribe/cardAttrs#5");
const $else_content__user_name = /*@__PURE__*/ _if_closure("#text/1", 1, ($scope) => _text($scope["#text/1"], $scope._.user_name));
const $else_content__setup = ($scope) => {
	$else_content__user_name._($scope);
	$else_content__attrs._($scope);
};
const $else_content__attrs__script = _script("__tests__/template.marko/effect/attrs#1", ($scope) => _attrs_script($scope, "#p/0"));
const $else_content__attrs = /*@__PURE__*/ _if_closure("#text/1", 1, ($scope) => {
	_attrs($scope, "#p/0", $scope._.attrs);
	$else_content__attrs__script($scope);
});
const $if_content__user_name = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => _attr_input_value_default($scope, "#input/0", $scope._.user_name));
const $if_content__setup = $if_content__user_name;
const $for_content__if = /*@__PURE__*/ _if("#text/1", "<input>", " ", $if_content__setup, "<p> </p>", " D ", $else_content__setup);
const $for_content__if2 = /*@__PURE__*/ _if("#text/2", $Card_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Card_content__walks), $if_content2__setup);
const $for_content__editing = /*@__PURE__*/ _let("editing/6", ($scope) => {
	$for_content__if($scope, $scope.editing ? 0 : 1);
	$for_content__if2($scope, $scope.editing ? 0 : 1);
});
const $for_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$for_content__editing($scope, !$scope.editing);
}));
const $for_content__setup = ($scope) => {
	$for_content__editing($scope, true);
	$for_content__setup__script($scope);
};
const $for_content__$params = ($scope, user) => $for_content__user($scope, user);
const $for_content__user = ($scope, user) => {
	$for_content__attrs($scope, (({ name, ...attrs }) => attrs)(user || {}));
	$for_content__cardAttrs($scope, (({ name, ...cardAttrs }) => cardAttrs)(user || {}));
	$for_content__user_name($scope, user?.name);
};
const $for_content__attrs = /*@__PURE__*/ _const("attrs", $else_content__attrs);
const $for_content__cardAttrs__closure = /*@__PURE__*/ _closure($Card_content__cardAttrs);
const $for_content__cardAttrs = /*@__PURE__*/ _const("cardAttrs", $for_content__cardAttrs__closure);
const $for_content__user_name__closure = /*@__PURE__*/ _closure($Card_content__user_name);
const $for_content__user_name = /*@__PURE__*/ _const("user_name", ($scope) => {
	$if_content__user_name($scope);
	$else_content__user_name($scope);
	$for_content__user_name__closure($scope);
});
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<button>toggle</button><!><!><!>", " b%b%", $for_content__setup, $for_content__$params);
const $input_users = ($scope, input_users) => $for($scope, [input_users]);
const $input = ($scope, input) => $input_users($scope, input.users);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);

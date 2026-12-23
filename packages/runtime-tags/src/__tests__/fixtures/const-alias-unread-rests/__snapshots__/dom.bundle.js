// template.marko
const $for_content__attrs__script = _script("a9", ($scope) => _attrs_script($scope, "a"));
const $for_content__attrs = /*@__PURE__*/ _const(18, ($scope) => {
	_attrs($scope, "a", $scope.s);
	$for_content__attrs__script($scope);
});
const $for_content__name = ($scope, name) => {
	_text($scope.b, name);
	$for_content__name2($scope, name);
	$for_content__name3($scope, name);
	$for_content__name4($scope, name);
	$for_content__name5($scope, name);
};
const $for_content__others__script = _script("a8", ($scope) => _attrs_script($scope, "c"));
const $for_content__others = /*@__PURE__*/ _const(20, ($scope) => {
	_attrs($scope, "c", $scope.u);
	$for_content__others__script($scope);
});
const $for_content__attrs2__script = _script("a7", ($scope) => _attrs_script($scope, "e"));
const $for_content__attrs2 = /*@__PURE__*/ _const(21, ($scope) => {
	_attrs($scope, "e", $scope.v);
	$for_content__attrs2__script($scope);
});
const $for_content__name2 = ($scope, name) => _text($scope.f, name);
const $for_content__attrs3__script = _script("a6", ($scope) => _attrs_script($scope, "g"));
const $for_content__attrs3 = /*@__PURE__*/ _const(23, ($scope) => {
	_attrs($scope, "g", $scope.x);
	$for_content__attrs3__script($scope);
});
const $for_content__name3 = ($scope, name) => _text($scope.h, name);
const $for_content__read = ($scope, read) => _text($scope.i, Object.keys(read).length);
const $for_content__attrs4__script = _script("a5", ($scope) => _attrs_script($scope, "j"));
const $for_content__attrs4 = /*@__PURE__*/ _const(24, ($scope) => {
	_attrs($scope, "j", $scope.y);
	$for_content__attrs4__script($scope);
});
const $for_content__name4 = ($scope, name) => _text($scope.k, name);
const $for_content__attrs5__script = _script("a4", ($scope) => _attrs_script($scope, "l"));
const $for_content__attrs5 = /*@__PURE__*/ _const(25, ($scope) => {
	_attrs($scope, "l", $scope.z);
	$for_content__attrs5__script($scope);
});
const $for_content__key = ($scope, id) => _text($scope.m, id);
const $for_content__name5 = ($scope, name) => _text($scope.n, name);
const $for_content__$params = ($scope, user) => $for_content__user($scope, user);
const $for_content__user = ($scope, user) => {
	$for_content__attrs($scope, (({ id, name, ...attrs }) => attrs)(user));
	$for_content__others($scope, (({ id, title, ...others }) => others)(user));
	$for_content__attrs2($scope, (({ id, name, ...attrs2 }) => attrs2)(user));
	$for_content__read($scope, (({ id, ...read }) => read)(user));
	$for_content__attrs3($scope, (({ id, name, ...attrs3 }) => attrs3)(user));
	$for_content__attrs4($scope, (({ name, ...attrs4 }) => attrs4)(user));
	$for_content__attrs5($scope, (({ id, name, ...attrs5 }) => attrs5)(user));
	$for_content__id($scope, user.id);
	$for_content__name($scope, user.name);
	_text($scope.d, user.title);
};
const $for_content__id = $for_content__key;
const $for = /*@__PURE__*/ _for_of(1, "<p> </p><p> </p><p> </p><p><!> <!></p><p> </p><p><!> <!></p>", " D l D l D l D%c%l D l D%c%", 0, $for_content__$params);
const $users = /*@__PURE__*/ _let(17, ($scope) => $for($scope, [$scope.r, "id"]));
const $setup__script = _script("a3", ($scope) => _on($scope.a, "click", function() {
	$users($scope, $scope.r.toReversed());
}));
const $address3__script = _script("a2", ($scope) => _attrs_script($scope, "c"));
const $petCopy__script = _script("a1", ($scope) => _attrs_script($scope, "f"));
const $attrs__script = _script("a0", ($scope) => _attrs_script($scope, "i"));

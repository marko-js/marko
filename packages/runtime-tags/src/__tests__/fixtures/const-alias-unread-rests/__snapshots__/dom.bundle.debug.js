// template.marko
const $template = "<button>reverse</button><!><p> </p><!><p></p><p><!> <!></p><p> </p>";
const $walks = " b%b D l%b bD%c%l D l";
const $for_content2__rest = ($scope, rest) => _text($scope["#text/2"], rest.join());
const $for_content2__$params = ($scope, $temp) => $for_content2__$temp($scope, $temp);
const $for_content2__$temp = ($scope, $temp) => {
	$for_content2__rest($scope, (([, , , ...rest]) => rest)($temp));
	_text($scope["#text/0"], $temp[0]);
	_text($scope["#text/1"], $temp[2]);
};
const $for_content__attrs__script = _script("__tests__/template.marko/effect/attrs#9", ($scope) => _attrs_script($scope, "#p/0"));
const $for_content__attrs = /*@__PURE__*/ _const("attrs", ($scope) => {
	_attrs($scope, "#p/0", $scope.attrs);
	$for_content__attrs__script($scope);
});
const $for_content__name = ($scope, name) => {
	_text($scope["#text/1"], name);
	$for_content__name2($scope, name);
	$for_content__name3($scope, name);
	$for_content__name4($scope, name);
	$for_content__name5($scope, name);
};
const $for_content__others__script = _script("__tests__/template.marko/effect/others#8", ($scope) => _attrs_script($scope, "#p/2"));
const $for_content__others = /*@__PURE__*/ _const("others", ($scope) => {
	_attrs($scope, "#p/2", $scope.others);
	$for_content__others__script($scope);
});
const $for_content__attrs2__script = _script("__tests__/template.marko/effect/attrs2#7", ($scope) => _attrs_script($scope, "#p/4"));
const $for_content__attrs2 = /*@__PURE__*/ _const("attrs2", ($scope) => {
	_attrs($scope, "#p/4", $scope.attrs2);
	$for_content__attrs2__script($scope);
});
const $for_content__name2 = ($scope, name) => _text($scope["#text/5"], name);
const $for_content__attrs3__script = _script("__tests__/template.marko/effect/attrs3#6", ($scope) => _attrs_script($scope, "#p/6"));
const $for_content__attrs3 = /*@__PURE__*/ _const("attrs3", ($scope) => {
	_attrs($scope, "#p/6", $scope.attrs3);
	$for_content__attrs3__script($scope);
});
const $for_content__name3 = ($scope, name) => _text($scope["#text/7"], name);
const $for_content__read = ($scope, read) => _text($scope["#text/8"], Object.keys(read).length);
const $for_content__attrs4__script = _script("__tests__/template.marko/effect/attrs4#5", ($scope) => _attrs_script($scope, "#p/9"));
const $for_content__attrs4 = /*@__PURE__*/ _const("attrs4", ($scope) => {
	_attrs($scope, "#p/9", $scope.attrs4);
	$for_content__attrs4__script($scope);
});
const $for_content__name4 = ($scope, name) => _text($scope["#text/10"], name);
const $for_content__attrs5__script = _script("__tests__/template.marko/effect/attrs5#4", ($scope) => _attrs_script($scope, "#p/11"));
const $for_content__attrs5 = /*@__PURE__*/ _const("attrs5", ($scope) => {
	_attrs($scope, "#p/11", $scope.attrs5);
	$for_content__attrs5__script($scope);
});
const $for_content__key = ($scope, id) => _text($scope["#text/12"], id);
const $for_content__name5 = ($scope, name) => _text($scope["#text/13"], name);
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
	_text($scope["#text/3"], user.title);
};
const $for_content__id = $for_content__key;
const $for = /*@__PURE__*/ _for_of("#text/1", "<p> </p><p> </p><p> </p><p><!> <!></p><p> </p><p><!> <!></p>", " D l D l D l D%c%l D l D%c%", 0, $for_content__$params);
const $users = /*@__PURE__*/ _let("users/17", ($scope) => $for($scope, [$scope.users, "id"]));
const $pattern2 = ($scope, $pattern) => {
	$attrs($scope, (({ id, name, ...attrs6 }) => attrs6)($pattern));
	_text($scope["#text/9"], $pattern.name);
};
const $input_users = ($scope, input_users) => {
	$users($scope, input_users);
	$pattern2($scope, input_users.find(({ id }) => id === "b"));
};
const $setup__script = _script("__tests__/template.marko/effect#3", ($scope) => _on($scope["#button/0"], "click", function() {
	$users($scope, $scope.users.toReversed());
}));
const $setup = $setup__script;
const $place = ($scope, place) => $address2($scope, place.address);
const $address2 = ($scope, $address) => {
	$address3($scope, (({ city, ...address }) => address)($address));
	_text($scope["#text/3"], $address.city);
};
const $address3__script = _script("__tests__/template.marko/effect/address#2", ($scope) => _attrs_script($scope, "#p/2"));
const $address3 = /*@__PURE__*/ _const("address", ($scope) => {
	_attrs($scope, "#p/2", $scope.address);
	$address3__script($scope);
});
const $input_place = $place;
const $for2 = /*@__PURE__*/ _for_of_unkeyed("#text/4", "<p><!> <!> <!></p>", "D%c%c%", 0, $for_content2__$params);
const $input_codes = ($scope, input_codes) => $for2($scope, [input_codes]);
const $pet = ($scope, pet) => $petCopy($scope, (({ id, ...petCopy }) => petCopy)(pet));
const $petCopy__script = _script("__tests__/template.marko/effect/petCopy#1", ($scope) => _attrs_script($scope, "#p/5"));
const $petCopy = /*@__PURE__*/ _const("petCopy", ($scope) => {
	_attrs_content($scope, "#p/5", $scope.petCopy);
	$petCopy__script($scope);
});
const $input_pet = $pet;
const $names = ($scope, names) => {
	$later($scope, (([, , ...later]) => later)(names));
	_text($scope["#text/6"], names[1]);
};
const $later = ($scope, later) => _text($scope["#text/7"], later.join());
const $input_names = $names;
const $attrs__script = _script("__tests__/template.marko/effect/attrs6#0", ($scope) => _attrs_script($scope, "#p/8"));
const $attrs = /*@__PURE__*/ _const("attrs6", ($scope) => {
	_attrs($scope, "#p/8", $scope.attrs6);
	$attrs__script($scope);
});
const $input = ($scope, input) => {
	$input_users($scope, input.users);
	$input_place($scope, input.place);
	$input_codes($scope, input.codes);
	$input_pet($scope, input.pet);
	$input_names($scope, input.names);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

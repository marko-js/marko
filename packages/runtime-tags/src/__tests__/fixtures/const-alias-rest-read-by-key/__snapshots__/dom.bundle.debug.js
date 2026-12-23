// template.marko
const $template = "<button>promote</button><p></p><p> </p><p> </p><p> </p><!><!>";
const $walks = " b bD lD l D l%c";
const $if_content__title = /*@__PURE__*/ _if_closure("#text/6", 0, ($scope) => _text($scope["#text/1"], $scope._.title));
const $if_content__setup = ($scope) => {
	$if_content__title._($scope);
	$if_content__others._($scope);
};
const $if_content__others__script = _script("__tests__/template.marko/effect/others#3", ($scope) => _attrs_script($scope, "#p/0"));
const $if_content__others = /*@__PURE__*/ _if_closure("#text/6", 0, ($scope) => {
	_attrs($scope, "#p/0", $scope._.others);
	$if_content__others__script($scope);
});
const $user = /*@__PURE__*/ _let("user/12", ($scope) => {
	$attrs($scope, (({ id, ...attrs }) => attrs)($scope.user));
	$user_title($scope, $scope.user.title);
});
const $attrs__script = _script("__tests__/template.marko/effect/attrs#1", ($scope) => _attrs_script($scope, "#p/1"));
const $attrs = /*@__PURE__*/ _const("attrs", ($scope) => {
	_attrs_content($scope, "#p/1", $scope.attrs);
	$attrs__script($scope);
});
const $user_title = /*@__PURE__*/ _const("user_title", ($scope) => _text($scope["#text/2"], $scope.user_title));
const $input_user = $user;
const $setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#button/0"], "click", function() {
	$user($scope, {
		...$scope.user,
		title: "Baker"
	});
}));
const $setup = $setup__script;
const $pattern2 = ($scope, $pattern) => {
	$home($scope, $pattern.address);
	_text($scope["#text/3"], $pattern.title);
};
const $home = ($scope, home) => {
	$rest($scope, (({ city, ...rest }) => rest)(home));
	_text($scope["#text/5"], home.city);
};
const $rest__script = _script("__tests__/template.marko/effect/rest#0", ($scope) => _attrs_script($scope, "#p/4"));
const $rest = /*@__PURE__*/ _const("rest", ($scope) => {
	_attrs($scope, "#p/4", $scope.rest);
	$rest__script($scope);
});
const $input_people = ($scope, input_people) => $pattern2($scope, input_people.find(({ id }) => id === "b"));
const $pet = ($scope, pet) => {
	$others($scope, (({ title, ...others }) => others)(pet));
	$if($scope, pet.lang ? 0 : 1);
	$title($scope, pet.title);
};
const $others = /*@__PURE__*/ _const("others", $if_content__others);
const $if = /*@__PURE__*/ _if("#text/6", "<p> </p>", " D ", $if_content__setup);
const $title = /*@__PURE__*/ _const("title", $if_content__title);
const $input_pet = $pet;
const $input = ($scope, input) => {
	$input_user($scope, input.user);
	$input_people($scope, input.people);
	$input_pet($scope, input.pet);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

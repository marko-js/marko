// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $for_content2__name__OR__user = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/name+user#7", 3, ($scope) => _text($scope["#text/0"], $scope._._.name + $scope.user));
const $for_content2__name = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/name#2", "name/6", $for_content2__name__OR__user, ($scope) => $scope._._, "__tests__/template.marko/subscribers/name#6", 0);
const $for_content2__setup = $for_content2__name;
const $for_content2__user = /*@__PURE__*/ _const("user", $for_content2__name__OR__user);
const $for_content2__$params = $for_content2__user;
const $if_content__for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<p> </p>", "D ", $for_content2__setup, $for_content2__$params);
const $if_content__input_labels = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_labels#1", "input_labels/5", ($scope) => $if_content__for($scope, [$scope._._.input_labels]), ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_labels#5", 0);
const $if_content__setup = $if_content__input_labels;
const $for_content__if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $for_content__open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#4", /*@__PURE__*/ _fill_let("open/4", ($scope) => $for_content__if($scope, $scope.open ? 0 : 1)));
const $for_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$for_content__open($scope, !$scope.open);
}));
const $for_content__setup = ($scope) => {
	$for_content__open($scope, true);
	$for_content__setup__script($scope);
};
const $for_content__$params = ($scope, $user) => $for_content__name($scope, $user?.name);
const $for_content__name__closure = /*@__PURE__*/ _closure($for_content2__name);
const $for_content__name = /*@__PURE__*/ _const("name", $for_content__name__closure);
const $for = /*@__PURE__*/ _for_of("#text/0", "<button>toggle</button><!><!>", " b%", $for_content__setup, $for_content__$params);
const $input_users = ($scope, input_users) => $for($scope, [input_users, "id"]);
const $input = ($scope, input) => {
	$input_users($scope, input.users);
	$input_labels($scope, input.labels);
};
const $input_labels__closure = /*@__PURE__*/ _closure($if_content__input_labels);
const $input_labels = /*@__PURE__*/ _const("input_labels", $input_labels__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);

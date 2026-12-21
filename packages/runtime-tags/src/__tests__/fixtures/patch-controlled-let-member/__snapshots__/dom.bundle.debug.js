// template.marko
const $template = "<h1> </h1><p> </p><button>Sign out</button>";
const $walks = "D lD l b";
const $user = /*@__PURE__*/ _fill_let_change("__tests__/template.marko/fill/user#2", "user/6", ($scope) => {
	$user_name($scope, $scope.user?.name);
	$user_address($scope, $scope.user?.address);
});
const $user_name = /*@__PURE__*/ _const("user_name", ($scope) => _text($scope["#text/0"], $scope.user_name));
const $user_address = /*@__PURE__*/ _const("user_address", ($scope) => $user_address_city($scope, $scope.user_address?.city));
const $user_address_city = /*@__PURE__*/ _const("user_address_city", ($scope) => _text($scope["#text/1"], $scope.user_address_city));
const $input_user = ($scope, input_user) => $user($scope, input_user, $valueChange);
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/2"], "click", function() {
	$user($scope, {
		name: "Guest",
		address: { city: "" }
	});
}));
const $setup = $setup__script;
const $input = ($scope, input) => $input_user($scope, input.user);
function $valueChange(next) {
	console.log(next);
}
_resumed["__tests__/template.marko/fn/$valueChange#0"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

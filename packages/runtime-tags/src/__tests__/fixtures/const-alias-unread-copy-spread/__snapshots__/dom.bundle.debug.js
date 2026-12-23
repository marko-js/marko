// tags/card.marko
const $template$1 = "<p><!> is <!></p>";
const $walks$1 = "D%c%l";
const $setup$1 = ($_) => {};
const $input_name$1 = ($scope, input_name) => _text($scope["#text/0"], input_name);
const $input_age$1 = ($scope, input_age) => _text($scope["#text/1"], input_age);
const $input$1 = ($scope, input) => {
	$input_name$1($scope, input.name);
	$input_age$1($scope, input.age);
};
var card_default = /*@__PURE__*/ _template("__tests__/tags/card.marko", $template$1, $walks$1, 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1, _w2) => `${_w0}<button>birthday</button>${_w1}<!>${_w2}<!><!>`)($template$1, $template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1, _w2) => `/${_w0}& b/${_w1}&%b/${_w2}&%c`)($walks$1, $walks$1, $walks$1);
const $for_content__$params = ($scope, friend) => {
	$input_name$1($scope["#childScope/0"], friend.name);
	$input_age$1($scope["#childScope/0"], friend.age);
};
const $if_content__pet_age = /*@__PURE__*/ _if_closure("#text/3", 0, ($scope) => $input_age$1($scope["#childScope/0"], $scope._.pet_age));
const $if_content__setup = ($scope) => {
	$if_content__pet_age._($scope);
	$if_content__pet_name._($scope);
};
const $if_content__pet_name = /*@__PURE__*/ _if_closure("#text/3", 0, ($scope) => $input_name$1($scope["#childScope/0"], $scope._.pet_name));
const $input_name = ($scope, input_name) => $input_name$1($scope["#childScope/0"], input_name);
const $input_age = ($scope, input_age) => $input_age$1($scope["#childScope/0"], input_age);
const $pet = /*@__PURE__*/ _let("pet/12", ($scope) => {
	$others($scope, (({ color, name, ...others }) => others)($scope.pet));
	$pet_age($scope, $scope.pet.age);
	$pet_name($scope, $scope.pet.name);
});
const $others = /*@__PURE__*/ _const("others", ($scope) => $others_age($scope, $scope.others.age));
const $others_age = /*@__PURE__*/ _const("others_age", ($scope) => $input_age$1($scope["#childScope/4"], $scope.others_age));
const $if = /*@__PURE__*/ _if("#text/3", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $if_content__setup);
const $pet_age = /*@__PURE__*/ _const("pet_age", ($scope) => {
	$input_age$1($scope["#childScope/2"], $scope.pet_age);
	$if($scope, $scope.pet_age ? 0 : 1);
	$if_content__pet_age($scope);
});
const $pet_name = /*@__PURE__*/ _const("pet_name", ($scope) => {
	$input_name$1($scope["#childScope/2"], $scope.pet_name);
	$name($scope, $scope.pet_name);
	$if_content__pet_name($scope);
});
const $name = ($scope) => $input_name$1($scope["#childScope/4"], $scope.pet_name);
const $input_pet = $pet;
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$pet($scope, {
		...$scope.pet,
		age: $scope.pet.age + 1
	});
}));
const $setup = $setup__script;
const $for = /*@__PURE__*/ _for_of("#text/5", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), 0, $for_content__$params);
const $input_friends = ($scope, input_friends) => $for($scope, [input_friends, "name"]);
const $input = ($scope, input) => {
	$input_pet($scope, input.pet);
	$input_friends($scope, input.friends);
	$input_name($scope, input.name);
	$input_age($scope, input.age);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

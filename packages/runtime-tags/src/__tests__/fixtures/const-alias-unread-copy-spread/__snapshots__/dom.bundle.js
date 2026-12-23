// tags/card.marko
const $template = "<p><!> is <!></p>";
const $walks = "D%c%l";
const $input_name = ($scope, input_name) => _text($scope.a, input_name);
const $input_age = ($scope, input_age) => _text($scope.b, input_age);

// template.marko
const $if_content__pet_age = /*@__PURE__*/ _if_closure(3, 0, ($scope) => $input_age($scope.a, $scope._.n));
const $if_content__setup = ($scope) => {
	$if_content__pet_age._($scope);
	$if_content__pet_name._($scope);
};
const $if_content__pet_name = /*@__PURE__*/ _if_closure(3, 0, ($scope) => $input_name($scope.a, $scope._.o));
const $pet = /*@__PURE__*/ _let(12, ($scope) => {
	$others($scope, (({ color, name, ...others }) => others)($scope.m));
	$pet_age($scope, $scope.m.age);
	$pet_name($scope, $scope.m.name);
});
const $others = /*@__PURE__*/ _const(15, ($scope) => $others_age($scope, $scope.p.age));
const $others_age = /*@__PURE__*/ _const(16, ($scope) => $input_age($scope.e, $scope.q));
const $if = /*@__PURE__*/ _if(3, $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks), $if_content__setup);
const $pet_age = /*@__PURE__*/ _const(13, ($scope) => {
	$input_age($scope.c, $scope.n);
	$if($scope, $scope.n ? 0 : 1);
	$if_content__pet_age($scope);
});
const $pet_name = /*@__PURE__*/ _const(14, ($scope) => {
	$input_name($scope.c, $scope.o);
	$name($scope, $scope.o);
	$if_content__pet_name($scope);
});
const $name = ($scope) => $input_name($scope.e, $scope.o);
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$pet($scope, {
		...$scope.m,
		age: $scope.m.age + 1
	});
}));

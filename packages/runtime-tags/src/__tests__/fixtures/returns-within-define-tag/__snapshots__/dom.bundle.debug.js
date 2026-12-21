// template.marko
const $template = "<button class=once> </button><button class=twice> </button>";
const $walks = "0& D 0&l D l";
const $Twice_content__value__OR__call = /*@__PURE__*/ _or(4, ($scope) => _return($scope, $_return2($scope)));
const $Twice_content__call = /*@__PURE__*/ _let("call/3", $Twice_content__value__OR__call);
const $Twice_content__setup = ($scope) => $Twice_content__call($scope, 2);
const $Twice_content__value = /*@__PURE__*/ _const("value", $Twice_content__value__OR__call);
const $Twice_content__$params = ($scope, $params3) => $Twice_content__$temp($scope, $params3[0]);
const $Twice_content__$temp = ($scope, $temp2) => $Twice_content__value($scope, $temp2.value);
const $Once_content__value__OR__call = /*@__PURE__*/ _or(4, ($scope) => _return($scope, $_return($scope)));
const $Once_content__call = /*@__PURE__*/ _let("call/3", $Once_content__value__OR__call);
const $Once_content__setup = ($scope) => $Once_content__call($scope, 1);
const $Once_content__value = /*@__PURE__*/ _const("value", $Once_content__value__OR__call);
const $Once_content__$params = ($scope, $params2) => $Once_content__$temp($scope, $params2[0]);
const $Once_content__$temp = ($scope, $temp) => $Once_content__value($scope, $temp.value);
const $clickOnceCount = /*@__PURE__*/ _let("clickOnceCount/8", ($scope) => {
	$Once_content__value($scope["#childScope/0"], $onClickOnce($scope));
	_text($scope["#text/3"], $scope.clickOnceCount);
});
const $clickTwiceCount = /*@__PURE__*/ _let("clickTwiceCount/10", ($scope) => {
	$Twice_content__value($scope["#childScope/4"], $onClickTwice($scope));
	_text($scope["#text/7"], $scope.clickTwiceCount);
});
function $setup($scope) {
	$Once_content__setup($scope["#childScope/0"]);
	$Twice_content__setup($scope["#childScope/4"]);
	_var($scope, "#childScope/0", $onClickOnce2);
	_var($scope, "#childScope/4", $onClickTwice2);
	$clickOnceCount($scope, 0);
	$clickTwiceCount($scope, 0);
}
const $onClickOnce2__script = _script("__tests__/template.marko/effect/onClickOnce#7", ($scope) => _on($scope["#button/2"], "click", $scope.onClickOnce));
const $onClickOnce2 = _var_resume("__tests__/template.marko/var/onClickOnce#4", /*@__PURE__*/ _const("onClickOnce", $onClickOnce2__script));
const $onClickTwice2__script = _script("__tests__/template.marko/effect/onClickTwice#6", ($scope) => _on($scope["#button/6"], "click", $scope.onClickTwice));
const $onClickTwice2 = _var_resume("__tests__/template.marko/var/onClickTwice#5", /*@__PURE__*/ _const("onClickTwice", $onClickTwice2__script));
const $_return2 = ($scope) => function() {
	if ($scope.call) {
		$Twice_content__call($scope, +$scope.call - 1);
		$scope.value();
	}
};
const $_return = ($scope) => function() {
	if ($scope.call) {
		$Once_content__call($scope, +$scope.call - 1);
		$scope.value();
	}
};
const $onClickOnce = ($scope) => function() {
	$clickOnceCount($scope, +$scope.clickOnceCount + 1);
};
const $onClickTwice = ($scope) => function() {
	$clickTwiceCount($scope, +$scope.clickTwiceCount + 1);
};
_resumed["__tests__/template.marko/fn/$_return2#2"] = $_return2;
_resumed["__tests__/template.marko/fn/$_return#0"] = $_return;
_resumed["__tests__/template.marko/fn/$onClickOnce#1"] = $onClickOnce;
_resumed["__tests__/template.marko/fn/$onClickTwice#3"] = $onClickTwice;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

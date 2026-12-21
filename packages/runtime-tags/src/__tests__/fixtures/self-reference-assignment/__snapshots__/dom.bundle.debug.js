// tags/counter.marko
const $template$2 = "<button> </button>";
const $walks$2 = " D l";
const $count$1 = /*@__PURE__*/ _let("count/5", ($scope) => {
	_return($scope, $scope.count);
	_text($scope["#text/1"], $scope.count);
});
const $setup__script$1 = _script("__tests__/tags/counter.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.input.step();
}));
function $setup$2($scope) {
	_return_change($scope, $valueChange($scope));
	$setup__script$1($scope);
}
const $input$1 = /*@__PURE__*/ _const("input", ($scope) => $count$1($scope, $scope.input.start));
const $valueChange = ($scope) => function(next) {
	$count$1($scope, next);
};
_resumed["__tests__/tags/counter.marko/fn/$valueChange#0"] = $valueChange;
var counter_default = /*@__PURE__*/ _template("__tests__/tags/counter.marko", $template$2, $walks$2, /*@__PURE__*/ _debug_return_setup($setup$2), $input$1);

// tags/pair.marko
const $template$1 = "<button> </button>";
const $walks$1 = " D l";
const $value$1 = /*@__PURE__*/ _let("value/5", ($scope) => {
	_return($scope, {
		value: $scope.value,
		valueChange: $_return($scope)
	});
	_text($scope["#text/1"], $scope.value);
});
const $setup__script = _script("__tests__/tags/pair.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.input.step();
}));
const $setup$1 = $setup__script;
const $input = /*@__PURE__*/ _const("input", ($scope) => $value$1($scope, $scope.input.start));
const $_return = ($scope) => function(next) {
	$value$1($scope, next);
};
_resumed["__tests__/tags/pair.marko/fn/$_return#0"] = $_return;
var pair_default = /*@__PURE__*/ _template("__tests__/tags/pair.marko", $template$1, $walks$1, /*@__PURE__*/ _debug_return_setup($setup$1), $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1, _w2) => `${_w0}${_w1}${_w2}<p><!> <!> <!></p>`)($template$2, $template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1, _w2) => `0${_w0}&0${_w1}&0${_w2}&D%c%c%l`)($walks$2, $walks$1, $walks$1);
const $count = _var_resume("__tests__/template.marko/var/count#3", /*@__PURE__*/ _const("count", ($scope) => _text($scope["#text/6"], $scope.count)));
function $setup($scope) {
	$setup$2($scope["#childScope/0"]);
	$input$1($scope["#childScope/0"], {
		start: 1,
		step: $step($scope)
	});
	$setup$1($scope["#childScope/2"]);
	$input($scope["#childScope/2"], {
		start: 10,
		step: $step2($scope)
	});
	$setup$1($scope["#childScope/4"]);
	$input($scope["#childScope/4"], {
		start: 20,
		step: $step3($scope)
	});
	_var($scope, "#childScope/0", $count);
	_var($scope, "#childScope/2", $pattern3);
	_var($scope, "#childScope/4", $pattern4);
}
const $pattern3 = _var_resume("__tests__/template.marko/var/$pattern#4", ($scope, $pattern) => {
	$value($scope, $pattern.value);
	$valueChange3($scope, $pattern.valueChange);
});
const $value = /*@__PURE__*/ _const("value", ($scope) => _text($scope["#text/7"], $scope.value));
const $valueChange3 = /*@__PURE__*/ _const("$valueChange");
const $pattern4 = _var_resume("__tests__/template.marko/var/$pattern2#5", ($scope, $pattern2) => {
	$other($scope, $pattern2.value);
	$valueChange4($scope, $pattern2.valueChange);
});
const $other = /*@__PURE__*/ _const("other", ($scope) => _text($scope["#text/8"], $scope.other));
const $valueChange4 = /*@__PURE__*/ _const("$valueChange2");
const $step3 = ($scope) => function() {
	$scope.$valueChange2(+$scope.other + 1);
};
const $step2 = ($scope) => function() {
	$scope.$valueChange($scope.value + 1);
};
const $step = ($scope) => function() {
	_var_change($scope["#childScope/0"], $scope.count + 1, "count");
};
_resumed["__tests__/template.marko/fn/$step3#2"] = $step3;
_resumed["__tests__/template.marko/fn/$step2#1"] = $step2;
_resumed["__tests__/template.marko/fn/$step#0"] = $step;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

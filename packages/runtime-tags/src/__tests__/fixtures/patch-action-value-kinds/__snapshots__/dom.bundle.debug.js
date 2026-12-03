// tags/child.marko
const $template$1 = "<button class=child>child</button>";
const $walks$1 = " b";
const $fromParent = _action_resume(_fill_let_resume("__tests__/tags/child.marko_0_fromParent#5/fill", "fromParent/5", ($scope) => {}), "fromParent/5", ($scope) => $scope.$fromParentFn, 0, "__tests__/tags/child.marko_0_fromParent#5/action");
const $fromParentFn2 = /*@__PURE__*/ _const("$fromParentFn", ($scope) => $fromParent($scope, $scope.$fromParentFn));
const $input_onDo = $fromParentFn2;
const $setup__script$1 = _script("__tests__/tags/child.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.fromParent("d");
}));
const $setup$1 = $setup__script$1;
const $input = ($scope, input) => $input_onDo($scope, input.onDo);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, " b", $setup$1, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!><!><!><button class=show>show</button>${_w0}<p> </p><button class=const>const</button><button class=picked>picked</button><button class=flip>flip</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b%b%b b/${_w0}&D l b b b`)(" b");
const $if_content2__fromParentSection = _action_resume(_let("fromParentSection/1", ($scope) => {}), "fromParentSection/1", ($scope) => $scope._.handlerB, 0, "__tests__/template.marko_2_fromParentSection#1/action");
const $if_content2__handlerB = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content2__fromParentSection($scope, $scope._.handlerB), "__tests__/template.marko_2_handlerB#0:11/setup");
const $if_content2__setup__script = _script("__tests__/template.marko_2", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.fromParentSection("s");
}));
const $if_content2__setup = ($scope) => {
	$if_content2__handlerB._($scope);
	$if_content2__setup__script($scope);
};
const $if_content__created = _action_resume(_let("created/1", ($scope) => {}), "created/1", ($scope) => $scope._.handlerA, 0, "__tests__/template.marko_1_created#1/action");
const $if_content__handlerA = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__created($scope, $scope._.handlerA));
const $if_content__setup__script = _script("__tests__/template.marko_1", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.created("n");
}));
const $if_content__setup = ($scope) => {
	$if_content__handlerA._($scope);
	$if_content__setup__script($scope);
};
const $picked = _action_resume(_let("picked/15", ($scope) => {}), "picked/15", ($scope) => $scope.$pickedFn, 0, "__tests__/template.marko_0_picked#15/action");
const $pickedFn2 = /*@__PURE__*/ _const("$pickedFn", ($scope) => $picked($scope, $scope.$pickedFn));
const $which__OR__handlerA__OR__handlerB = /*@__PURE__*/ _or(12, ($scope) => $pickedFn2($scope, $scope.which ? $scope.handlerA : $scope.handlerB), 2);
const $handlerA2 = /*@__PURE__*/ _const("handlerA", ($scope) => {
	$input_onDo($scope["#childScope/3"], $scope.handlerA);
	$handlerA3($scope, $scope.handlerA);
	$which__OR__handlerA__OR__handlerB($scope);
	$if_content__handlerA($scope);
});
const $handlerB2 = /*@__PURE__*/ _const("handlerB", ($scope) => {
	$which__OR__handlerA__OR__handlerB($scope);
	$if_content2__handlerB($scope);
});
const $log = _let("log/8", ($scope) => {
	_text($scope["#text/4"], $scope.log.join(", "));
	$handlerA2($scope, $handlerA($scope));
	$handlerB2($scope, $handlerB($scope));
});
const $which = _let("which/9", $which__OR__handlerA__OR__handlerB);
const $if = /*@__PURE__*/ _if("#text/0", "<button class=section>section</button>", " ", $if_content2__setup);
const $if2 = /*@__PURE__*/ _if("#text/1", "<button class=created>created</button>", " ", $if_content__setup);
const $show = _let("show/16", ($scope) => $if2($scope, $scope.show ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/2"], "click", function() {
		$show($scope, true);
	});
	_on($scope["#button/5"], "click", function() {
		$scope.fromConst("c");
	});
	_on($scope["#button/6"], "click", function() {
		$scope.picked("p");
	});
	_on($scope["#button/7"], "click", function() {
		$which($scope, !$scope.which);
	});
});
function $setup($scope) {
	$setup$1($scope["#childScope/3"]);
	$log($scope, []);
	$which($scope, true);
	$if($scope, true ? 0 : 1);
	$show($scope, false);
	$setup__script($scope);
}
const $fromConst = _action_resume(_let("fromConst/13", ($scope) => {}), "fromConst/13", ($scope) => $scope.handlerA, 0, "__tests__/template.marko_0_fromConst#13/action");
const $handlerA3 = ($scope) => $fromConst($scope, $scope.handlerA);
const $handlerA = ($scope) => (x) => {
	$log($scope, [...$scope.log, `a ${x}`]);
};
const $handlerB = ($scope) => (x) => {
	$log($scope, [...$scope.log, `b ${x}`]);
};
_resumed["__tests__/template.marko_0/handlerA"] = $handlerA;
_resumed["__tests__/template.marko_0/handlerB"] = $handlerB;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

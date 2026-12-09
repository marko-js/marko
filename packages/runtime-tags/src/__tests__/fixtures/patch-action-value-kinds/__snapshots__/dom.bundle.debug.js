// tags/child.marko
const $template$1 = "<button class=child>child</button>";
const $walks$1 = " b";
const $pattern2 = _action_resume(_let("$pattern/5", ($scope) => $fromParent($scope, $scope.$pattern[0])), ($scope) => $scope.$fromParentFn, 0, "__tests__/tags/child.marko_0_$pattern#5/action");
const $fromParentFn2 = /*@__PURE__*/ _const("$fromParentFn", ($scope) => $pattern2($scope, $scope.$fromParentFn));
const $input_onDo = $fromParentFn2;
const $fromParent = /*@__PURE__*/ _const("fromParent");
const $setup__script$1 = _script("__tests__/tags/child.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.fromParent("d");
}));
const $setup$1 = $setup__script$1;
const $input = ($scope, input) => $input_onDo($scope, input.onDo);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, " b", $setup$1, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!><!><!><button class=show>show</button>${_w0}<p> </p><button class=const>const</button><button class=picked>picked</button><button class=flip>flip</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b%b%b b/${_w0}&D l b b b`)(" b");
const $if_content2__$pattern = _action_resume(_let("$pattern3/1", ($scope) => $if_content2__fromParentSection($scope, $scope.$pattern3[0])), ($scope) => $scope._.handlerB, 0, "__tests__/template.marko_2_$pattern3#1/action");
const $if_content2__handlerB = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content2__$pattern($scope, $scope._.handlerB), "__tests__/template.marko_2_handlerB#0:11/setup");
const $if_content2__setup__script = _script("__tests__/template.marko_2", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.fromParentSection("s");
}));
const $if_content2__setup = ($scope) => {
	$if_content2__handlerB._($scope);
	$if_content2__setup__script($scope);
};
const $if_content2__fromParentSection = /*@__PURE__*/ _const("fromParentSection");
const $if_content__$pattern = _action_resume(_let("$pattern4/1", ($scope) => $if_content__created($scope, $scope.$pattern4[0])), ($scope) => $scope._.handlerA, 0, "__tests__/template.marko_1_$pattern4#1/action");
const $if_content__handlerA = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__$pattern($scope, $scope._.handlerA));
const $if_content__setup__script = _script("__tests__/template.marko_1", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.created("n");
}));
const $if_content__setup = ($scope) => {
	$if_content__handlerA._($scope);
	$if_content__setup__script($scope);
};
const $if_content__created = /*@__PURE__*/ _const("created");
const $pattern6 = _action_resume(_let("$pattern2/16", ($scope) => $picked($scope, $scope.$pattern2[0])), ($scope) => $scope.$pickedFn, 0, "__tests__/template.marko_0_$pattern2#16/action");
const $pickedFn2 = /*@__PURE__*/ _const("$pickedFn", ($scope) => $pattern6($scope, $scope.$pickedFn));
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
const $log = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_log#8/fill", "log/8", ($scope) => {
	_text($scope["#text/4"], $scope.log.join(", "));
	$handlerA2($scope, $handlerA($scope));
	$handlerB2($scope, $handlerB($scope));
});
const $which = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_which#9/fill", "which/9", $which__OR__handlerA__OR__handlerB);
const $if = /*@__PURE__*/ _if("#text/0", "<button class=section>section</button>", " ", $if_content2__setup);
const $if2 = /*@__PURE__*/ _if("#text/1", "<button class=created>created</button>", " ", $if_content__setup);
const $show = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_show#18/fill", "show/18", ($scope) => $if2($scope, $scope.show ? 0 : 1));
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
const $pattern5 = _action_resume(_let("$pattern/13", ($scope) => $fromConst($scope, $scope.$pattern[0])), ($scope) => $scope.handlerA, 0, "__tests__/template.marko_0_$pattern#13/action");
const $handlerA3 = ($scope) => $pattern5($scope, $scope.handlerA);
const $fromConst = /*@__PURE__*/ _const("fromConst");
const $picked = /*@__PURE__*/ _const("picked");
const $handlerA = ($scope) => (x) => {
	$log($scope, [...$scope.log, `a ${x}`]);
};
const $handlerB = ($scope) => (x) => {
	$log($scope, [...$scope.log, `b ${x}`]);
};
_resumed["__tests__/template.marko_0/handlerA"] = $handlerA;
_resumed["__tests__/template.marko_0/handlerB"] = $handlerB;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

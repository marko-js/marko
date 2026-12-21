// template.marko
const $template = "<!><!><!><!><!><!><!><!><button>Update</button>";
const $walks = "b%b%b%b%b%b%b%b b";
var Row = class {
	constructor(n) {
		this.a = n;
	}
	get label() {
		return "label" + this.a;
	}
};
const $if_content2__r = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], JSON.stringify($scope._.r2)));
const $if_content2__setup = $if_content2__r;
const $for_content6__$params = ($scope, $temp5) => _text($scope["#text/0"], $temp5.nested?.f);
const $for_content5__r = ($scope, r3) => _text($scope["#text/1"], JSON.stringify(r3));
const $for_content5__$params = ($scope, $temp4) => {
	_text($scope["#text/0"], $temp4.a);
	$for_content5__$deep($scope, $temp4.nested.deep);
};
const $for_content5__$deep = ($scope, $deep) => $for_content5__r($scope, (({ h, ...r3 }) => r3)($deep));
const $for_content4__r = ($scope, r2) => _text($scope["#text/1"], JSON.stringify(r2));
const $for_content4__$params = ($scope, $temp3) => {
	_text($scope["#text/0"], $temp3.a);
	$for_content4__$nested($scope, $temp3.nested);
};
const $for_content4__$nested = ($scope, $nested) => $for_content4__r($scope, (({ d, ...r2 }) => r2)($nested));
const $for_content3__$params = ($scope, $temp2) => {
	_text($scope["#text/0"], $temp2.a);
	_text($scope["#text/1"], $temp2.c);
	_text($scope["#text/2"], $temp2.e);
};
const $if_content__$temp_label = /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => _text($scope["#text/0"], $scope._.$temp_label));
const $if_content__setup = ($scope) => {
	$if_content__$temp_label._($scope);
	_text($scope["#text/1"], "shadow");
};
const $for_content2__if = /*@__PURE__*/ _if("#text/0", "<p> </p>", "D ", $if_content2__setup);
const $for_content2__n = /*@__PURE__*/ _for_closure("#text/5", ($scope) => $for_content2__if($scope, $scope._.n ? 0 : 1), 11);
const $for_content2__setup = $for_content2__n;
const $for_content2__$params = ($scope, $temp6) => $for_content2__$nested($scope, $temp6.nested);
const $for_content2__$nested = ($scope, $nested3) => $for_content2__r($scope, (({ d, ...r2 }) => r2)($nested3 || {}));
const $for_content2__r = /*@__PURE__*/ _const("r2", $if_content2__r);
const $for_content__if = /*@__PURE__*/ _if("#text/2", "<p><!> <!></p>", "D%c%", $if_content__setup);
const $for_content__n = /*@__PURE__*/ _for_closure("#text/0", ($scope) => $for_content__if($scope, $scope._.n ? 0 : 1), 10);
const $for_content__setup = $for_content__n;
const $for_content__$temp_label = /*@__PURE__*/ _const("$temp_label", ($scope) => {
	_text($scope["#text/1"], $scope.$temp_label);
	$if_content__$temp_label($scope);
});
const $for_content__$params = ($scope, $temp) => {
	_text($scope["#text/0"], $temp.a);
	$for_content__$temp_label($scope, $temp.label);
};
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<p><!> <!></p><!><!>", "D%c%l%", $for_content__setup, $for_content__$params);
const $for2 = /*@__PURE__*/ _for_of_unkeyed("#text/1", "<p><!> <!> <!></p>", "D%c%c%", 0, $for_content3__$params);
const $for3 = /*@__PURE__*/ _for_of_unkeyed("#text/2", "<p><!> <!></p>", "D%c%", 0, $for_content4__$params);
const $for4 = /*@__PURE__*/ _for_of_unkeyed("#text/3", "<p><!> <!></p>", "D%c%", 0, $for_content5__$params);
const $for5 = /*@__PURE__*/ _for_of_unkeyed("#text/4", "<p> </p>", "D ", 0, $for_content6__$params);
const $for6 = /*@__PURE__*/ _for_of_unkeyed("#text/5", "<!><!><!>", "b%", $for_content2__setup, $for_content2__$params);
const $for7 = /*@__PURE__*/ _for_of_unkeyed("#text/6", "<p>unread</p>");
const $rows = ($scope, rows) => {
	$for2($scope, [rows]);
	$for3($scope, [rows]);
	$for4($scope, [rows]);
	$for5($scope, [rows]);
	$for6($scope, [rows]);
	$for7($scope, [rows]);
};
const $n = /*@__PURE__*/ _let("n/8", ($scope) => {
	$for($scope, [[new Row($scope.n)]]);
	$rows($scope, [{
		a: $scope.n,
		c: $scope.n,
		e: $scope.n,
		nested: {
			d: $scope.n,
			f: $scope.n,
			deep: {
				h: $scope.n,
				i: $scope.n
			}
		}
	}]);
	$for_content__n($scope);
	$for_content2__n($scope);
});
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/7"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 1);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

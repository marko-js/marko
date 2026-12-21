// template.marko
function $defaulted(a, b = "def") {
	return a + ":" + b;
}
function $nullary() {
	return "none";
}
function $third(...nums) {
	return nums.join("-");
}
function $second(name, num) {
	return `${name}:${num}`;
}
_resume("__tests__/template.marko/fn/$defaulted#7", $defaulted);
_resume("__tests__/template.marko/fn/$nullary#5", $nullary);
_resume("__tests__/template.marko/fn/$third#3", $third);
_resume("__tests__/template.marko/fn/$second#1", $second);
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let result = "pending";
	const first = _resume_scoped(() => {
		result = ((second) => second("A", 42))(_hoist_read_error);
	}, "__tests__/template.marko/fn/$first#0", $scope0_id);
	const second = $second;
	const viaAlias = _resume_scoped(() => {
		const alias = _hoist_read_error;
		result = alias(1, 2, 3);
	}, "__tests__/template.marko/fn/$viaAlias#2", $scope0_id);
	const third = $third;
	const callNullary = _resume_scoped(() => {
		result = ((nullary) => nullary())(_hoist_read_error);
	}, "__tests__/template.marko/fn/$callNullary#4", $scope0_id);
	const nullary = $nullary;
	const callDefaulted = _resume_scoped(() => {
		result = ((defaulted) => defaulted("x"))(_hoist_read_error);
	}, "__tests__/template.marko/fn/$callDefaulted#6", $scope0_id);
	const defaulted = $defaulted;
	_html(`<button id=direct>direct</button>${_el_mark($scope0_id, "#button/0")}<button id=alias>alias</button>${_el_mark($scope0_id, "#button/1")}<button id=nullary>nullary</button>${_el_mark($scope0_id, "#button/2")}<button id=defaulted>defaulted</button>${_el_mark($scope0_id, "#button/3")}<div>${_text_mark($scope0_id, "#text/4", result)}</div>`);
	_script($scope0_id, "__tests__/template.marko/effect#8");
	_scope($scope0_id, {
		first,
		second,
		viaAlias,
		third,
		callNullary,
		nullary,
		callDefaulted,
		defaulted
	}, "__tests__/template.marko", 0, {
		first: "2:8",
		second: "3:8",
		viaAlias: "4:8",
		third: "5:8",
		callNullary: "6:8",
		nullary: "7:8",
		callDefaulted: "8:8",
		defaulted: "9:8"
	});
	_debug_assert_hoist(second);
	_debug_assert_hoist(third);
	_debug_assert_hoist(nullary);
	_debug_assert_hoist(defaulted);
}, 1);

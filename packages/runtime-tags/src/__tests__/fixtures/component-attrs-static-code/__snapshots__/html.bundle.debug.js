// tags/counter.marko
var counter_default = _template("__tests__/tags/counter.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", input.format(count))}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/counter.marko/effect#0");
	_scope($scope0_id, {
		input,
		count
	}, "__tests__/tags/counter.marko", 0, {
		input: 0,
		count: "1:6"
	});
});

// template.marko
const formatNumber = $formatNumber;
const formatNumber2 = $formatNumber2;
function $formatNumber(n) {
	return "$" + n.toFixed(2);
}
function $formatNumber2(n) {
	return "$" + n.toFixed(2);
}
_resume("__tests__/template.marko/fn/$formatNumber#0", $formatNumber);
_resume("__tests__/template.marko/fn/$formatNumber2#1", $formatNumber2);
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	counter_default({ format: formatNumber });
	counter_default({ format: formatNumber2 });
}, 1);

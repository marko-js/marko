// counter.marko
var counter_default = _template("__tests__/counter.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button class=counter>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/counter.marko/effect#0");
	_scope($scope0_id, { count }, "__tests__/counter.marko", 0, { count: "1:6" });
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<div>${_unescaped(counter_default.render({ $global: { renderId: "child" } }).toString())}</div><section>`);
	counter_default({});
	_html(`</section><button id=start>Start</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);

// counter.marko
var counter_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button class=counter>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a0");
	_scope($scope0_id, { c: count });
});

// template.marko
var template_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<div>${_unescaped(counter_default.render({ $global: { renderId: "child" } }).toString())}</div><section>`);
	counter_default({});
	_html(`</section><button id=start>Start</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "b0");
	_scope($scope0_id, {});
}, 1);

// tags/counter.marko
var counter_default = _template("__tests__/tags/counter.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $shared = _shared("__tests__/tags/counter.marko_0_#shared#2/shared", () => {
		const $scope1_id = _scope_id();
		let count = 0;
		const $return = count;
		_scope($scope1_id, { "#TagVariableChange": _resume_scoped(function(next) {
			count = next;
		}, "__tests__/tags/counter.marko_1/valueChange", $scope1_id) || void 0 }, "__tests__/tags/counter.marko", "1:2");
		_resume_branch($scope1_id);
		return $return;
	});
	let count = _shared_return($shared);
	_shared_var($scope0_id, "#scopeOffset/3", $shared, "__tests__/tags/counter.marko_0_count#4/var");
	_shared_scope($scope0_id, "#shared/2", $shared);
	_html(`<button>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/counter.marko_0");
	_scope($scope0_id, { count }, "__tests__/tags/counter.marko", 0, { count: "1:9" });
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let rows = [
		1,
		2,
		3
	];
	_for_of(rows, (row) => {
		const $scope1_id = _scope_id();
		_html(`<div${_attr_class(`row-${row}`)}>`);
		counter_default({});
		_html(`</div>${_el_mark($scope1_id, "#div/0")}`);
		_scope($scope1_id, {}, "__tests__/template.marko", "2:2");
	}, 0, $scope0_id, "#text/0", 1, 1, 0, 0, 1);
	_html(`<button class=remove>remove</button>${_el_mark($scope0_id, "#button/1")}<button class=add>add</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, { rows }, "__tests__/template.marko", 0, { rows: "1:6" });
}, 1);

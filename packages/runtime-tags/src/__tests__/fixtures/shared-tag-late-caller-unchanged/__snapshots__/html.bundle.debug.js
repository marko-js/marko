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
	counter_default({});
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", resolveAfter(0, 1), () => {
			const $scope3_id = _scope_id();
			counter_default({});
		}, 0);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("loading...");
	}, void 0, "__tests__/template.marko_2*content");
}, 1);

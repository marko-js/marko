// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $value__closures = new Set();
	let value = "first";
	let label = "idle";
	const $previewFn = _resume_scoped(function() {
		label = "saved";
		value = new Promise((resolve) => {
			globalThis.settle = resolve;
		});
	}, "__tests__/template.marko_0/previewFn2", $scope0_id);
	let [preview, loading] = _action($scope0_id, "__tests__/template.marko_0_$pattern#8/action");
	const $saveFn = _resume_scoped(async () => {
		label = "saving";
		await new Promise((resolve) => {
			globalThis.resume = resolve;
		});
		preview();
	}, "__tests__/template.marko_0/saveFn2", $scope0_id);
	let [save, saving] = _action($scope0_id, "__tests__/template.marko_0_$pattern2#12/action");
	_html(`<p>${_text_mark($scope0_id, "#text/0", label)} ${_text_mark($scope0_id, "#text/1", saving || loading ? "pending" : "idle", 2)}</p><button>save</button>${_el_mark($scope0_id, "#button/2")}`);
	_try($scope0_id, "#text/3", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", value, (v) => {
			const $scope3_id = _scope_id();
			_html(`<b>${_text_mark($scope3_id, "#text/0", v)}</b>`);
			_scope($scope3_id, {}, "__tests__/template.marko", "19:4");
		});
		_subscribe($value__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "18:2"), "__tests__/template.marko_1_value#0:4/subscribe", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("<i>placeholder</i>");
	}, void 0, "__tests__/template.marko_2*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		label,
		$previewFn,
		preview,
		loading,
		$saveFn,
		save,
		saving,
		"ClosureScopes:value/16": $value__closures
	}, "__tests__/template.marko", 0, {
		label: "2:8",
		$previewFn: 0,
		preview: "3:10",
		loading: "3:19",
		$saveFn: 0,
		save: "9:10",
		saving: "9:16"
	});
}, 1);

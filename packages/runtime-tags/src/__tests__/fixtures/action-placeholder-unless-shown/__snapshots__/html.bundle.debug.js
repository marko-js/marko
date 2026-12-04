// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $value__closures = new Set();
	let value = "first";
	let more = false;
	let label = "idle";
	const $quietFn = _resume_scoped(function() {
		return value = new Promise((resolve) => {
			globalThis.settle = resolve;
		});
	}, "__tests__/template.marko_0/quietFn2", $scope0_id);
	let quiet = _action($scope0_id, "__tests__/template.marko_0_quiet#10/action");
	const $loadFn = _resume_scoped(function() {
		label = "loading";
		more = true;
		return value = new Promise((resolve) => {
			globalThis.settle = resolve;
		});
	}, "__tests__/template.marko_0/loadFn2", $scope0_id);
	let load = _action($scope0_id, "__tests__/template.marko_0_load#12/action");
	_html(`<p>${_text_mark($scope0_id, "#text/0", label)}</p><button>quiet</button>${_el_mark($scope0_id, "#button/1")}<button>load</button>${_el_mark($scope0_id, "#button/2")}`);
	_try($scope0_id, "#text/3", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", value, (v) => {
			const $scope5_id = _scope_id();
			_html(`<b>${_text_mark($scope5_id, "#text/0", v)}</b>`);
			_scope($scope5_id, {}, "__tests__/template.marko", "20:4");
		});
		_subscribe($value__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "19:2"), "__tests__/template.marko_1_value#0:5/subscribe", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html("<i>placeholder</i>");
	}, void 0, "__tests__/template.marko_4*content");
	_if(() => {
		if (more) {
			const $scope2_id = _scope_id();
			_try($scope2_id, "#text/0", () => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_await($scope3_id, "#text/0", value, (v) => {
					const $scope7_id = _scope_id();
					_html(`<u>${_text_mark($scope7_id, "#text/0", v)}</u>`);
					_scope($scope7_id, {}, "__tests__/template.marko", "25:6");
				});
				_subscribe($value__closures, _scope($scope3_id, {
					_: _scope_with_id($scope2_id),
					"ClosureSignalIndex:value/13": 1
				}, "__tests__/template.marko", "24:4"), "__tests__/template.marko_3_value#0:5/subscribe", 0);
				_resume_branch($scope3_id);
			}, () => {
				_scope_reason();
				const $scope6_id = _scope_id();
				_html("<i>new placeholder</i>");
			}, void 0, "__tests__/template.marko_6*content");
			_scope($scope2_id, {}, "__tests__/template.marko", "23:2");
			return 0;
		}
	}, $scope0_id, "#text/4");
	_script($scope0_id, "__tests__/template.marko_0_load#12");
	_script($scope0_id, "__tests__/template.marko_0_quiet#10");
	_scope($scope0_id, {
		value,
		label,
		$quietFn,
		quiet,
		$loadFn,
		load,
		"ClosureScopes:value/13": $value__closures
	}, "__tests__/template.marko", 0, {
		value: "1:6",
		label: "3:8",
		$quietFn: 0,
		quiet: "4:9",
		$loadFn: 0,
		load: "9:9"
	});
}, 1);

// child.marko
var child_default = _template("__tests__/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<span>child</span>");
});

// template.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "__tests__/child.marko", flush$1, "ready:__tests__/child.marko");
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $show__closures = new Set();
	let show = false;
	_html(`<button>show</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_try($scope1_id, "#text/0", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_if(() => {
				if (show) {
					const $scope6_id = _scope_id();
					$Child_withLoadAssets({});
					_scope($scope6_id, {}, "__tests__/template.marko", "8:6");
					return 0;
				}
			}, $scope2_id, "#text/0");
			_subscribe($show__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "7:4"), "__tests__/template.marko_2_show#0:3/subscribe");
		}, void 0, (err) => {
			const $scope5_reason = _scope_reason();
			const $scope5_id = _scope_id();
			_html(`<em>${_text_mark($scope5_id, "#text/0", err.message, _write_guard($scope5_reason, 0))}</em>`);
			_write_if($scope5_reason, 0) && _scope($scope5_id, {}, "__tests__/template.marko", "9:6");
		}, 0, "__tests__/template.marko_5*content");
		_await($scope1_id, "#text/1", resolveAfter("done", 4), (value) => {
			const $scope7_id = _scope_id();
			_html(`<b>${_escape(value)}</b>`);
		}, 0);
		_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:2");
	}, () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html("loading outer");
	}, void 0, "__tests__/template.marko_4*content");
	_try($scope0_id, "#text/2", () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_if(() => {
			if (show) {
				const $scope10_id = _scope_id();
				$Child_withLoadAssets({});
				_scope($scope10_id, {}, "__tests__/template.marko", "15:4");
				return 0;
			}
		}, $scope3_id, "#text/0");
		_await($scope3_id, "#text/1", resolveAfter("discarded", 4), (value) => {
			const $scope11_id = _scope_id();
			_html(_escape(value));
		}, 0);
		_subscribe($show__closures, _scope($scope3_id, {
			_: _scope_with_id($scope0_id),
			"ClosureSignalIndex:show/4": 1
		}, "__tests__/template.marko", "14:2"), "__tests__/template.marko_3_show#0:3/subscribe");
	}, () => {
		_scope_reason();
		const $scope8_id = _scope_id();
		_html("loading local");
	}, (err) => {
		const $scope9_reason = _scope_reason();
		const $scope9_id = _scope_id();
		_html(`<i>${_text_mark($scope9_id, "#text/0", err.message, _write_guard($scope9_reason, 0))}</i>`);
		_write_if($scope9_reason, 0) && _scope($scope9_id, {}, "__tests__/template.marko", "18:4");
	}, "__tests__/template.marko_8*content", "__tests__/template.marko_9*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, { "ClosureScopes:show/4": $show__closures }, "__tests__/template.marko", 0);
}, 1);

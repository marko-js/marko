// template.marko
function boom(message) {
	throw new Error(message);
}
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $n__closures = new Set();
	let show = false;
	let n = 0;
	_html(`<button class=show>show</button>${_el_mark($scope0_id, "#button/0")}<button class=inc>inc</button>${_el_mark($scope0_id, "#button/1")}`);
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			_try($scope1_id, "#text/0", () => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_await($scope3_id, "#text/0", resolveAfter("late", 1), (value) => {
					const $scope5_id = _scope_id();
					_html(`<em>${_escape(boom("body " + value))}</em>`);
				}, 0);
			}, () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_html(`<b>loading ${_text_mark($scope2_id, "#text/0", n, 2)}</b>`);
				_script($scope2_id, "__tests__/template.marko/effect/n#2");
				_subscribe($n__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "12:6"), "__tests__/template.marko/subscribe/n#3");
			}, () => {
				_scope_reason();
				const $scope4_id = _scope_id();
				_html(`<i>caught ${_escape(boom("catch"))}</i>`);
			}, "__tests__/template.marko/content#1", "__tests__/template.marko/content#4");
			_scope($scope1_id, {}, "__tests__/template.marko", "10:2");
			return 0;
		}
	}, $scope0_id, "#text/2");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		n,
		"ClosureScopes:n/5": $n__closures
	}, "__tests__/template.marko", 0, { n: "7:6" });
}, 1);

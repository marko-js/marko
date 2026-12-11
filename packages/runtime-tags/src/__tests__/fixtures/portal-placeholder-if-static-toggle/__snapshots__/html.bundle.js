// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><div id=slot></div><main>`);
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", resolveAfter("ready", 1), (v) => {
			const $scope5_id = _scope_id();
			_portal_class("body", "dark");
			const $portal_mask = _portal_attr("body", "data-mode", v);
			_portal_resume($scope5_id, "a2", 1, { "S0": $portal_mask });
			_html(`<span>${_escape(v)}</span>`);
		}, 0);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		let on = true;
		_html(`<button id=toggle>toggle</button>${_el_mark($scope2_id, "a")}`);
		_if(() => {
			{
				const $scope3_id = _scope_id();
				_portal_attr("body", "data-mode", "ph");
				_portal_class("body", "dark");
				_portal_resume($scope3_id, "a0", 1);
				_portal_body("#slot", () => {
					_scope_id();
					_html("<span class=ph-body>spinner</span>");
				}, $scope3_id, "b");
				_scope($scope3_id, {});
				return 0;
			}
		}, $scope2_id, "b");
		_script($scope2_id, "a1");
		_scope($scope2_id, { c: on });
	}, void 0, "a3");
	_html("</main>"), _trailers("</body></html>");
}, 1);

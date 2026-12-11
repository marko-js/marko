// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><main>`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_portal_body("body", () => {
				const $scope2_id = _scope_id();
				_html("<div class=modal>");
				_await($scope2_id, "#text/0", resolveAfter("loaded", 1), (v) => {
					const $scope3_id = _scope_id();
					_html(`<span class=res>${_escape(v)}</span>`);
				}, 0);
				_html("</div>");
			}, $scope1_id, "#portal/0");
			_scope($scope1_id, {}, "__tests__/template.marko", "7:8");
			return 0;
		}
	}, $scope0_id, "#text/0");
	_html(`<button id=toggle>Toggle</button>${_el_mark($scope0_id, "#button/1")}</main>`), _trailers("</body></html>");
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, { open }, "__tests__/template.marko", 0, { open: "2:6" });
}, 1);
